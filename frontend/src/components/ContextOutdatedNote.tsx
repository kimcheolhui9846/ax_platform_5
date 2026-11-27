/** 가져온 작업에 새 버전이 생겼다는 안내(다시 가져오지는 않는다). 답변 확인·결과 화면이 같이 쓴다. */
export function ContextOutdatedNote() {
  return (
    <p className="small" role="note">
      가져온 작업에 새 버전이 있어요. 이 작업은 가져올 때의 내용을 그대로 써요.
    </p>
  );
}
