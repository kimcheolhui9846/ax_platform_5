import type { JSX } from "react";

import type { AnswerBody, GlossaryTerm, CoachingMode, ResultView, ReviseBody, SessionSummary, SessionView, TaskSummary } from "../api/types";
import { FlowPanel } from "../components/FlowPanel";
import { NextSteps } from "../components/NextSteps";
import { QuestionCard } from "../components/QuestionCard";
import { ReviseCard } from "../components/ReviseCard";
import { AppShell } from "../layout/AppShell";
import type { WorkHeadProps } from "../layout/AppShell";
import type { RailProps } from "../layout/Rail";
import type { DocumentFile } from "../lib/document";
import type { DocumentFormat } from "../lib/documentFormats";
import { answeredBefore, firstEditable, isEditable, questionPosition } from "../lib/flowView";
import { modeName } from "../lib/modes";
import { isPrivate } from "../lib/privacy";
import { questionKicker } from "../lib/question";
import { appliedSourceIds, evidenceButton, resultHeading, versionBeforeEvidence } from "../lib/evidence";
import type { ExampleAction } from "../lib/question";
import type { CarrySource } from "../lib/carry";
import { nextSteps, nextTaskRows, refineItems } from "../lib/nextSteps";
import type { NextStep, NextTaskRow, RefineItem } from "../lib/nextSteps";
import type { Route } from "../lib/routes";
import { versionIsStale } from "../lib/sessions";
import { NAV_LABELS, coachingSteps, enabledNav, railActive, railItems } from "../lib/shell";
import type { NavKey } from "../lib/shell";
import { ConfirmScreen } from "../screens/ConfirmScreen";
import { FailedMain, FailedSide, GeneratingMain, GeneratingSide } from "../screens/GenerationScreens";
import { DocumentsScreen, documentsSide } from "../screens/DocumentsScreen";
import { EditMain, EditSide } from "../screens/EditScreen";
import { EvidenceMain, EvidenceSide } from "../screens/EvidenceScreen";
import { GuideScreen } from "../screens/GuideScreen";
import { HomeScreen } from "../screens/HomeScreen";
import { NextTasksMain } from "../screens/NextTasksScreen";
import { RefineMain, RefineSide } from "../screens/RefineScreen";
import { RequestScreen } from "../screens/RequestScreen";
import { MediaPanel } from "../components/MediaPanel";
import { ResultMain, ResultSide } from "../screens/ResultScreen";
import { SavedMain, SavedSide } from "../screens/SavedScreen";
import { LoadingScreen, UnavailableScreen } from "../screens/StatusScreens";
import { VersionMain, VersionSide } from "../screens/VersionScreen";
import { WorkScreen, workSide } from "../screens/WorkScreen";
import { exportTarget } from "../lib/exportDialog";
import { documentFileOf } from "./documentFile";
import type { ScreenModel } from "./screenModel";

/** 화면 버튼이 부르는 동작. 앱은 handlers.ts의 makeHandlers가, 미리보기는 NOOP_HANDLERS가 준다. */
export type Handlers = {
  navigate: (key: NavKey) => void;
  guide: () => void;
  goHome: () => void;
  guideClosed: (task: string) => void; // 과제 소개 창을 닫았다(본 기록을 남긴다)
  retry: () => void;
  start: (task: string) => void;
  changeDraft: (task: string, text: string) => void;
  changeInput: (key: string, text: string) => void; // 질문 답·답 고치기·문구 고치기 초안(키는 화면 모델의 draftKey)
  pickMode: (task: string, mode: CoachingMode) => void;
  answer: (body: AnswerBody) => void;
  example: (action: ExampleAction["action"], isPrivate: boolean) => void; // isPrivate: 질문 카드의 비공개 체크('다른 예시 보기'에 실린다)
  earlyDraft: () => void;
  edit: (questionId: string) => void;
  revise: (questionId: string, body: ReviseBody) => void;
  backToQuestions: () => void;
  generate: () => void;
  showResult: () => void;
  confirm: () => void;
  continueQuestions: () => void;
  resume: (summary: SessionSummary) => void;
  openVersion: (sessionId: string, version: number) => void;
  saveVersion: () => void;
  deleteSession: (sessionId: string) => void;
  renameSession: (sessionId: string, name: string) => void;
  unsaveVersion: (sessionId: string, version: number) => void;
  saveSupplements: (values: Record<string, string | null>, privacy: Record<string, boolean>) => void;
  acknowledgeNotice: (task: string, acknowledged: boolean) => void;
  applySupplements: () => void;
  editSection: (order: number) => void;
  submitEdit: (order: number, text: string) => void;
  download: (file: DocumentFile, format: DocumentFormat) => void;
  reviewEvidence: () => void;
  applyEvidence: (sourceId: string) => void;
  openBeforeEvidence: () => void;
  dropCarry: (task: string) => void;
  clearContext: () => void;
  finish: () => void;
  openRefine: () => void;
  openNext: (version: number) => void;
  refineRequest: (text: string, sectionOrder: number | null) => void;
  deepen: () => void;
  pickNext: (row: NextTaskRow, from: CarrySource) => void;
  requestImage: () => void; // 지금 결과로 이미지 한 장 만들기(확인 창을 거친 뒤)
  insertImage: (jobId: string) => void; // 다 만든 이미지를 결과에 넣기
};

export type ScreenParts = { main: JSX.Element; side: JSX.Element | null };

/** 화면 모델 → 본문과 오른쪽 패널. 판단은 하지 않고 모델과 lib의 순수 함수로만 그린다. */
export function renderScreen(model: ScreenModel, busy: boolean, on: Handlers, glossary: GlossaryTerm[]): ScreenParts {
  const file = documentFileOf(model);
  const download = (format: DocumentFormat) => {
    if (file) on.download(file, format);
  };
  const target = exportTarget(file?.basename ?? "");
  switch (model.kind) {
    case "generating":
      return { main: <GeneratingMain generation={model.generation} startedAt={model.startedAt} estimateSeconds={model.estimateSeconds} now={model.now} />, side: <GeneratingSide flow={model.session.flow} /> };
    case "failed":
      return {
        main: (
          <FailedMain
            hasResult={model.session.has_result}
            busy={busy}
            canGenerate={model.session.can_generate}
            onRetry={on.generate}
            onConfirm={on.confirm}
            onShowResult={on.showResult}
          />
        ),
        side: <FailedSide flow={model.session.flow} />,
      };
    case "loading":
      return { main: <LoadingScreen />, side: null };
    case "refine":
      return {
        main: (
          <RefineMain
            key={model.draftKey}
            sections={model.result.result.sections}
            items={refineItems({
              busy,
              canGenerate: model.session.can_generate,
              resultStale: model.session.result_stale,
              hasEditableAnswer: firstEditable(model.session.flow) !== null,
              supplementCount: model.session.supplements.length,
              evidenceSources: model.task.evidence_sources,
            })}
            text={model.draft}
            busy={busy}
            canGenerate={model.session.can_generate}
            onTextChange={(text) => on.changeInput(model.draftKey, text)}
            onRefine={on.refineRequest}
            onItem={(action) => refineItemHandler(action, model, on)}
            onBack={on.showResult}
          />
        ),
        side: <RefineSide flow={model.session.flow} />,
      };
    case "next":
      return {
        main: (
          <NextTasksMain
            rows={nextTaskRows(model.items)}
            from={{ sessionId: model.session.session_id, version: model.version }}
            busy={busy}
            onPick={on.pickNext}
            onBack={on.showResult}
          />
        ),
        side: null,
      };
    case "evidence":
      return {
        main: <EvidenceMain items={model.items} />,
        side: (
          <EvidenceSide
            flow={model.session.flow}
            items={model.items}
            applied={appliedSourceIds(model.result.result.evidence)}
            busy={busy}
            onApply={on.applyEvidence}
            onBack={on.showResult}
          />
        ),
      };
    case "unavailable":
      return { main: <UnavailableScreen onRetry={on.retry} onHome={on.goHome} />, side: null };
    case "home":
      return {
        main: (
          <HomeScreen
            tasks={model.tasks}
            sessions={model.sessions}
            onStart={on.start}
            onResume={on.resume}
            onWork={() => on.navigate("work")}
          />
        ),
        side: null,
      };
    case "guide":
      return { main: <GuideScreen onStart={on.goHome} />, side: null };
    case "work":
      return { main: <WorkScreen sessions={model.sessions} busy={busy} onResume={on.resume} onRename={on.renameSession} onDelete={on.deleteSession} />, side: workSide(model.sessions, on.goHome) };
    case "documents":
      return { main: <DocumentsScreen sessions={model.sessions} busy={busy} onOpen={on.openVersion} onUnsave={on.unsaveVersion} />, side: documentsSide(model.sessions, on.goHome) };
    case "request": {
      const task = model.task.task_type;
      return {
        main: (
          <RequestScreen
            task={model.task}
            form={model.form}
            draft={model.draft}
            context={model.context}
            carryFailed={model.carryFailed}
            acknowledged={model.noticeAcknowledged}
            guideAutoOpen={model.guideAutoOpen}
            busy={busy}
            onPickTask={on.goHome}
            onGuideClosed={() => on.guideClosed(task)}
            onAcknowledge={(acknowledged) => on.acknowledgeNotice(task, acknowledged)}
            onExcludeContext={() => on.dropCarry(task)}
            onChange={(text) => on.changeDraft(task, text)}
            onStart={(mode) => on.pickMode(task, mode)}
          />
        ),
        side: null,
      };
    }
    case "question":
      return {
        main: (
          <QuestionCard
            key={model.question.question_id}
            question={model.question}
            help={model.session.question_help}
            helpOpen={model.helpOpen}
            glossary={glossary}
            text={model.draft}
            onTextChange={(text) => on.changeInput(model.draftKey, text)}
            kicker={questionKicker(model.question, answeredBefore(model.session.flow))}
            request={model.session.raw_input}
            defaultPrivate={isPrivate(model.session.private_names, model.question.field)}
            busy={busy}
            onAnswer={on.answer}
            onExample={on.example}
            onEarlyDraft={on.earlyDraft}
          />
        ),
        side: flowSide(model.session, false),
      };
    case "revise": {
      const questionId = model.item.question.question_id;
      return {
        main: (
          <ReviseCard
            key={questionId}
            item={model.item}
            text={model.draft}
            onTextChange={(text) => on.changeInput(model.draftKey, text)}
            defaultPrivate={isPrivate(model.session.private_names, model.item.field)}
            busy={busy}
            onRevise={(body) => on.revise(questionId, body)}
            onCancel={on.backToQuestions}
          />
        ),
        side: flowSide(model.session, false),
      };
    }
    case "confirm": {
      const editable = model.session.flow.filter(isEditable);
      return {
        main: (
          <ConfirmScreen
            task={model.task}
            session={model.session}
            busy={busy}
            onAct={(action) => (action === "generate" ? on.generate() : on.showResult())}
            editableFields={editable.map((item) => item.field)}
            onEditAnswer={(field) => {
              const item = editable.find((i) => i.field === field);
              if (item) on.edit(item.question.question_id);
            }}
            onBackToQuestion={model.session.next_question ? on.backToQuestions : null}
            onClearContext={on.clearContext}
          />
        ),
        side: flowSide(model.session, true),
      };
    }
    case "result": {
      return {
        main: <ResultMain task={model.task} session={model.session} result={model.result} images={model.images} glossary={glossary} busy={busy} onConfirm={on.confirm} onRegenerate={on.generate} />,
        side:
          model.result === null ? null : (
            <ResultSide
              session={model.session}
              version={model.result.version}
              heading={resultHeading(model.result.version.reason)}
              withSources={model.result.result.evidence.length > 0}
              evidence={evidenceAction(model.task, model.result, on)}
              onBeforeEvidence={versionBeforeEvidence(model.result.version) === null ? null : on.openBeforeEvidence}
              busy={busy}
              supplements={supplementProps(model.session, model.result, on)}
              media={model.media ? <MediaPanel view={model.media.view} estimateSeconds={model.media.estimateSeconds} images={model.images} busy={busy} now={model.media.now} onRequest={on.requestImage} onInsert={on.insertImage} /> : null}
              onSave={on.saveVersion}
              onRefine={on.openRefine}
              exportTarget={target}
              onDownload={download}
              next={model.result.version.saved ? <NextSteps steps={nextSteps(model.session, busy, true, true).filter((step) => step.action !== "refine")} onAct={stepHandler(model.result.version.version, on)} /> : null}
            />
          ),
      };
    }
    case "edit": {
      const order = model.section.order;
      return {
        main: (
          <EditMain
            key={`${model.result.version.version}-${order}`}
            section={model.section}
            text={model.draft}
            onTextChange={(text) => on.changeInput(model.draftKey, text)}
            busy={busy}
            onSubmit={(text) => on.submitEdit(order, text)}
            onBack={on.showResult}
          />
        ),
        side: <EditSide flow={model.session.flow} supplements={supplementProps(model.session, model.result, on)} busy={busy} />,
      };
    }
    case "saved":
      return {
        main: (
          <SavedMain
            task={model.task}
            version={model.version}
            finished={model.session.finished}
            steps={<NextSteps steps={nextSteps(model.session, busy, model.version.latest, model.version.version.saved)} onAct={stepHandler(model.version.version.version, on)} />}
            onDocuments={() => on.navigate("documents")}
            onOpen={() => on.openVersion(model.session.session_id, model.version.version.version)}
            exportTarget={target}
            onDownload={download}
          />
        ),
        side: <SavedSide session={model.session} />,
      };
    case "version":
      return {
        main: (
          <VersionMain
            task={model.task}
            version={model.version}
            stale={versionIsStale(model.version, model.session)}
            images={model.images}
            glossary={glossary}
            onCurrent={on.showResult}
          />
        ),
        side: <VersionSide version={model.version} exportTarget={target} onDocuments={() => on.navigate("documents")} onDownload={download} />,
      };
  }
}

/** 세 갈래 버튼 → 동작. 다른 과제는 지금 보고 있는 그 버전에서 이어 간다. */
function stepHandler(version: number, on: Handlers) {
  return (action: NextStep["action"]) => {
    if (action === "finish") on.finish();
    else if (action === "refine") on.openRefine();
    else on.openNext(version);
  };
}

/** 보완 메뉴의 다른 방법 → 기존 화면. 보완 정보는 결과 화면 오른쪽 패널에서 채운다. */
function refineItemHandler(action: RefineItem["action"], model: Extract<ScreenModel, { kind: "refine" }>, on: Handlers) {
  const editable = firstEditable(model.session.flow);
  const firstSection = model.result.result.sections[0];
  if (action === "deepen") on.deepen();
  else if (action === "change_answers" && editable) on.edit(editable);
  else if (action === "supplements") on.showResult();
  else if (action === "edit_text" && firstSection) on.editSection(firstSection.order);
  else if (action === "evidence") on.reviewEvidence();
  else if (action === "continue") on.continueQuestions();
  else if (action === "regenerate") on.generate();
}

function flowSide(session: SessionView, atConfirm: boolean): JSX.Element {
  return (
    <FlowPanel
      modeLabel={modeName(session.mode)}
      position={questionPosition(session.flow, session.progress.cap)}
      request={session.raw_input}
      stages={coachingSteps(1)}
      flow={session.flow}
      atConfirm={atConfirm}
    />
  );
}

/** 보완 패널에 넘길 값: 지금 입력과 미반영 여부는 세션, 반영한 값은 지금 결과의 것이다. */
function supplementProps(session: SessionView, result: ResultView, on: Handlers) {
  return {
    current: session.supplements,
    applied: result.supplements,
    changed: session.supplements_changed,
    canGenerate: session.can_generate,
    onSave: on.saveSupplements,
    onApply: on.applySupplements,
  };
}

/** 결과 화면의 근거 버튼. 자료가 없는 과제면 없다. */
function evidenceAction(task: TaskSummary, result: ResultView, on: Handlers) {
  const button = evidenceButton(task.evidence_sources, result.result.evidence.length > 0);
  return button === null ? null : { ...button, onReview: on.reviewEvidence };
}

/** 과제 이름(작업 패널 제목·문서 제목). 과제 밖 화면은 null이다. */
export function projectOf(model: ScreenModel): string | null {
  return "task" in model ? model.task.title : null;
}

/** 작업 패널 제목 영역: 과제 안 화면만 과제 이름과 '과제 선택'을 둔다. */
export function workHeadOf(model: ScreenModel, busy: boolean, onPickTask: () => void): WorkHeadProps | null {
  const project = projectOf(model);
  // 요청 화면은 단일 폼이라 제목 줄 없이 패널 맨 아래에 '과제 선택'을 둔다(C02)
  return project === null || model.kind === "request" ? null : { title: project, onPickTask, pickDisabled: busy };
}

/** 목록 화면의 이름(왼쪽 메뉴 이름과 같다). */
function listTitle(kind: "work" | "documents"): string {
  return NAV_LABELS[kind === "work" ? "work" : "documents"];
}

export function pageTitle(model: ScreenModel): string {
  const project = projectOf(model) ?? (model.kind === "work" || model.kind === "documents" ? listTitle(model.kind) : null);
  return project ? `창작자 AX · ${project}` : "창작자 AX";
}

/** 왼쪽 메뉴 props. 코칭 화면과 재고 화면이 같은 메뉴를 쓴다. */
export function railProps(route: Route, busy: boolean, on: Pick<Handlers, "navigate" | "guide">): RailProps {
  return { items: railItems(railActive(route), enabledNav(busy)), onNavigate: on.navigate, onGuide: on.guide, guideDisabled: busy };
}

type ViewProps = { route: Route; model: ScreenModel; busy: boolean; on: Handlers; glossary: GlossaryTerm[]; mainId?: string };

/** 뼈대까지 그린 화면 하나. 앱과 미리보기 갤러리가 같이 쓴다(갤러리는 프레임마다 mainId를 바꾼다). */
export function AppView({ route, model, busy, on, glossary, mainId }: ViewProps) {
  const { main, side } = renderScreen(model, busy, on, glossary);
  return (
    <AppShell
      rail={railProps(route, busy, on)}
      header={{ page: null, single: model.kind === "request" }}
      workHead={workHeadOf(model, busy, on.goHome)}
      side={side}
      mainId={mainId}
    >
      {main}
    </AppShell>
  );
}
