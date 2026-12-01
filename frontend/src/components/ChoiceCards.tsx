import { useId } from "react";

type Props<T extends string> = {
  legend: string;
  options: { value: T; label: string }[];
  value: T;
  disabled?: boolean;
  onChange: (value: T) => void;
};

/** 2~4개짜리 단일 선택을 테두리 버튼 카드 줄로 그린다. 진짜 라디오를 두고(시각적으로만 숨김) 고른 카드에 ✓가 붙는다. */
export function ChoiceCards<T extends string>({ legend, options, value, disabled = false, onChange }: Props<T>) {
  const name = useId();
  return (
    <fieldset className="choice-cards">
      <legend>{legend}</legend>
      <div className="choice-cards-row">
        {options.map((o) => (
          <label key={o.value} className={o.value === value ? "choice-card is-checked" : "choice-card"}>
            <input type="radio" name={name} value={o.value} checked={o.value === value} disabled={disabled} onChange={() => onChange(o.value)} />
            <span>{o.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
