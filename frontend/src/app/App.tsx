import { useEffect, useMemo, useReducer, useRef, useState } from "react";

import { InventoryApp } from "../inventory/InventoryApp";
import { inventoryTitle } from "../inventory/view";
import { Toast } from "../components/Toast";
import { toOutcome } from "../api/client";
import { getEstimates, getGlossary, getMedia } from "../api/coaching";
import { exportDocument } from "../lib/download";
import { draftToRestore, inputDraftWrites, readDraft, readInputDraft, writeDraft, writeInputDraft } from "../lib/drafts";
import { carryScreenOf, isRouteHash, parseRoute, taskOf, toHash } from "../lib/routes";
import { readGuideSeen, writeGuideSeen } from "../lib/guide";
import { browserStorage } from "../lib/storage";
import { mediaFetchDelay } from "../lib/media";
import { TOAST_MS } from "../lib/toast";
import { makeHandlers } from "./handlers";
import { needsLoad } from "./load";
import { assetWork, assetsToLoad } from "./assets";
import { estimatesShouldLoad } from "./estimates";
import { glossaryShouldLoad } from "./glossary";
import { createRunner, loadAsset, startLoad } from "./requests";
import { inputDraftKey, screenModel } from "./screenModel";
import { initialState, isBusy, reducer } from "./state";
import { AppView, pageTitle, railProps } from "./view";

/** 앱 상태는 reducer 하나가 바꾼다. 여기서는 주소·불러오기·저장소·알림 같은 바깥과의 연결만 한다. */
export default function App() {
  const [state, dispatch] = useReducer(reducer, window.location.hash, (hash: string) => initialState(parseRoute(hash)));
  const run = useMemo(() => createRunner(dispatch), []);
  const storage = useMemo(browserStorage, []);

  // 주소 → 상태(뒤로 가기·직접 입력)
  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash;
      if (isRouteHash(hash)) dispatch({ type: "navigated", route: parseRoute(hash) });
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  // 상태 → 주소. 화면이 바뀌면 본문으로 초점을 옮기고 맨 위로 올린다.
  useEffect(() => {
    const hash = toHash(state.route);
    if (window.location.hash !== hash) window.location.hash = hash;
    document.getElementById("main")?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, [state.route]);

  // 화면에 모자란 데이터 불러오기
  useEffect(() => {
    const load = needsLoad(state);
    if (load) void startLoad(run, load);
  }, [state, run]);

  // 용어 풀이는 화면 불러오기와 따로 받는다. 실패하면 표시만 빠진다(알림 없음).
  // 렌더가 깨어나는 동안 첫 요청이 실패할 수 있어, 실패했으면 과제 목록이 온 뒤에 한 번 더 받는다(모두 합쳐 최대 두 번).
  const glossaryPending = useRef(false); // 받는 중(StrictMode의 effect 두 번 실행에도 한 번만 부른다)
  const [glossaryFailures, setGlossaryFailures] = useState(0); // 실패하면 늘려 effect를 다시 돌린다
  const [glossaryDone, setGlossaryDone] = useState(false); // 성공했다(빈 목록이어도 다시 부르지 않는다)
  const tasksArrived = state.tasks !== null;
  useEffect(() => {
    if (!glossaryShouldLoad({ done: glossaryDone, pending: glossaryPending.current, failures: glossaryFailures, tasksArrived })) return;
    glossaryPending.current = true;
    void getGlossary()
      .then(toOutcome)
      .then((outcome) => {
        if (outcome.ok) dispatch({ type: "glossaryLoaded", glossary: outcome.data });
        return outcome.ok;
      })
      .catch(() => false)
      .then((ok) => {
        glossaryPending.current = false;
        if (ok) setGlossaryDone(true);
        else setGlossaryFailures((n) => n + 1);
      });
  }, [glossaryDone, glossaryFailures, tasksArrived]);

  // 예상 걸리는 시간은 세션의 과제마다 받는다. 실패하면 남은 시간 줄만 빠지고(알림 없음), 생성을 시작할 때 한 번 더 받는다.
  const estimatesPending = useRef(new Set<string>()); // 받는 중인 과제(StrictMode의 effect 두 번 실행에도 한 번만 부른다)
  const [estimateFailures, setEstimateFailures] = useState<Record<string, number>>({}); // 과제별 실패 횟수, 늘면 effect를 다시 돌린다
  const sessionTask = state.session?.task_type ?? null;
  const generating = state.inflight?.generating != null;
  const estimatesLoaded = sessionTask !== null && sessionTask in state.estimates;
  useEffect(() => {
    const failures = sessionTask === null ? 0 : (estimateFailures[sessionTask] ?? 0);
    const pending = sessionTask !== null && estimatesPending.current.has(sessionTask);
    if (sessionTask === null || !estimatesShouldLoad({ task: sessionTask, loaded: estimatesLoaded, pending, failures, generating })) return;
    const task = sessionTask;
    estimatesPending.current.add(task);
    void getEstimates(task)
      .then(toOutcome)
      .then((outcome) => {
        if (outcome.ok) dispatch({ type: "estimatesLoaded", task, estimates: outcome.data });
        return outcome.ok;
      })
      .catch(() => false)
      .then((ok) => {
        estimatesPending.current.delete(task);
        if (!ok) setEstimateFailures((counts) => ({ ...counts, [task]: (counts[task] ?? 0) + 1 }));
      });
  }, [sessionTask, estimatesLoaded, estimateFailures, generating]);

  // 쓰다 만 요청 글은 과제 화면에 처음 들어올 때 저장소에서 꺼낸다
  const task = taskOf(state.route);
  useEffect(() => {
    if (task !== null && !(task in state.drafts)) {
      dispatch({ type: "draftChanged", key: task, text: readDraft(storage, task) });
    }
  }, [task, state.drafts, storage]);

  useEffect(() => {
    if (task !== null && !(task in state.guideSeen)) {
      dispatch({ type: "guideSeenLoaded", task, seen: readGuideSeen(storage, task) });
    }
  }, [task, state.guideSeen, storage]);

  // 알림은 잠시 뒤 닫는다
  useEffect(() => {
    if (state.toast === null) return;
    const timer = window.setTimeout(() => dispatch({ type: "toastClosed" }), TOAST_MS);
    return () => window.clearTimeout(timer);
  }, [state.toast]);

  const model = screenModel(state);

  // 보내기 전 입력(직접 답변·답 고치기·문구 고치기)은 그 화면에 처음 들어올 때 저장소에서 꺼내고, 상태가 바뀌면 저장소에 따라 쓴다
  // 쓰기를 읽기보다 먼저 선언한다: 같은 렌더에서 방금 지운 초안이 저장소에 남은 옛 글로 되살아나지 않게 한다
  const writtenDrafts = useRef(state.drafts);
  useEffect(() => {
    for (const { key, text } of inputDraftWrites(writtenDrafts.current, state.drafts)) writeInputDraft(storage, key, text);
    writtenDrafts.current = state.drafts;
  }, [state.drafts, storage]);
  const inputKey = inputDraftKey(model);
  useEffect(() => {
    if (inputKey === null) return;
    const restored = draftToRestore(state.drafts, inputKey, readInputDraft(storage, inputKey));
    if (restored !== null) dispatch({ type: "draftChanged", key: inputKey, text: restored });
  }, [inputKey, state.drafts, storage]);
  // 결과 이미지는 화면 불러오기와 따로, 그릴 이미지마다 한 번씩 받는다(받는 중인 id는 끝날 때까지 적어 두어 StrictMode에서도 두 번 받지 않는다)
  const [inFlightAssets] = useState(() => new Set<string>());
  // 목록은 렌더마다 새 배열이라 의존성으로 쓰면 effect가 매번 돈다. 같은 목록이면 같은 문자열이 되도록 id를 이어 붙여 의존성으로 둔다.
  const pendingAssets = assetsToLoad(model, state.assets).join(" ");
  useEffect(() => {
    const work = assetWork(pendingAssets.split(" ").filter(Boolean), inFlightAssets);
    for (const assetId of work.request) dispatch({ type: "assetRequested", assetId });
    for (const assetId of work.fetch) {
      inFlightAssets.add(assetId);
      void loadAsset(assetId)
        .then((url) => dispatch({ type: "assetLoaded", assetId, url }))
        .finally(() => inFlightAssets.delete(assetId));
    }
  }, [pendingAssets, inFlightAssets]);

  // 이미지 작업 목록은 이미지 패널이 보이는 결과 화면에서 받는다: 들어오면 한 번, 진행 중인 작업이 있는 동안 3초마다.
  // 타이머는 세션·화면을 떠나거나 상태가 바뀌면 지워져(cleanup) StrictMode의 effect 두 번 실행에도 요청이 겹치지 않는다. 늦은 응답은 reducer가 세션 id로 버린다.
  const mediaSession = model.kind === "result" && model.result !== null && model.task.image ? model.session.session_id : null;
  const mediaJobs = state.media !== null && state.media.sessionId === mediaSession ? state.media.view.jobs : null;
  const mediaPending = useRef(false); // 받는 중이면 같은 요청을 겹쳐 보내지 않는다(끝나면 상태가 바뀌어 effect가 다시 돈다)
  const [mediaFailures, setMediaFailures] = useState(0);
  useEffect(() => setMediaFailures(0), [mediaSession]); // 다른 세션에서는 실패 횟수를 새로 센다
  const mediaDelay = mediaFetchDelay({ sessionId: mediaSession, jobs: mediaJobs, failures: mediaFailures });
  useEffect(() => {
    if (mediaSession === null || mediaDelay === null) return;
    const sessionId = mediaSession;
    const timer = window.setTimeout(() => {
      if (mediaPending.current) return;
      mediaPending.current = true;
      void getMedia(sessionId)
        .then(toOutcome)
        .then((outcome) => {
          if (outcome.ok) dispatch({ type: "mediaLoaded", sessionId, view: outcome.data });
          setMediaFailures(outcome.ok ? 0 : (n) => n + 1);
        })
        .catch(() => setMediaFailures((n) => n + 1))
        .finally(() => {
          mediaPending.current = false;
        });
    }, mediaDelay);
    return () => window.clearTimeout(timer);
  }, [mediaSession, mediaDelay, state.media, mediaFailures]);

  const title = state.route.name === "inventory" ? inventoryTitle(state.route.tab) : pageTitle(model); // 제목은 여기서만 정한다
  useEffect(() => {
    document.title = title;
  }, [title]);

  const on = makeHandlers({
    state,
    carryScreen: carryScreenOf(state.route),
    run,
    dispatch,
    saveDraft: (key, text) => writeDraft(storage, key, text),
    markGuideSeen: (guideTask) => writeGuideSeen(storage, guideTask),
    exportDocument,
  });
  const route = state.route;
  return (
    <>
      {route.name === "inventory" ? (
        <InventoryApp
          tab={route.tab}
          rail={railProps(route, isBusy(state), on)}
          onTab={(tab) => dispatch({ type: "navigated", route: { name: "inventory", tab } })}
          confirmLeave={() => window.confirm("저장하지 않은 입력이 있어요. 떠나면 입력이 사라져요. 이동할까요?")}
        />
      ) : (
        <>
          <AppView route={route} model={model} busy={isBusy(state)} on={on} glossary={state.glossary} />
          <Toast message={state.toast} />
        </>
      )}
    </>
  );
}
