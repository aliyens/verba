import {
  languages,
  label,
  type Detection,
  type Selection,
} from "./core/language";

type Props = {
  language: Selection;
  detected: Detection;
  onLanguage: (s: Selection) => void;
  keepMixed: boolean;
  onMixed: (v: boolean) => void;
  disabled: boolean;
};
export function ControlsBar({
  language,
  detected,
  onLanguage,
  keepMixed,
  onMixed,
  disabled,
}: Props) {
  return (
    <div className="languages">
      <label>
        Language
        <select
          disabled={disabled}
          value={language}
          onChange={(e) => onLanguage(e.target.value as Selection)}
        >
          <option value="auto">Auto-detect</option>
          <option value="id">Bahasa Indonesia</option>
          {Object.entries(languages)
            .filter(([code]) => code !== "id")
            .map(([code, name]) => (
              <option key={code} value={code}>
                {name}
              </option>
            ))}
        </select>
      </label>
      {language === "auto" && <span>{label(detected)}</span>}
      <label>
        <input
          type="checkbox"
          checked={keepMixed}
          disabled={disabled}
          onChange={(e) => onMixed(e.target.checked)}
        />
        Keep mixed languages
      </label>
    </div>
  );
}
