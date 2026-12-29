import { set, unset, type StringInputProps } from "sanity";

const HEX = /^#[0-9a-f]{6}$/i;

/** A colour picker with the code next to it. An empty field means the colour that the website was designed with. */
export const colourInput = (original: string) =>
  function ColourInput({ value, onChange, readOnly, elementProps }: StringInputProps) {
    const change = (next: string) => onChange(next ? set(next.toLowerCase()) : unset());
    return (
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10 }}>
        <input
          type="color"
          aria-label="Pick a colour"
          value={value && HEX.test(value) ? value : original}
          disabled={readOnly}
          onChange={(e) => change(e.currentTarget.value)}
          style={{ width: 56, height: 38, padding: 2, border: "1px solid #8886", borderRadius: 4, background: "transparent", cursor: "pointer" }}
        />
        <input
          {...elementProps}
          type="text"
          value={value ?? ""}
          placeholder={original}
          maxLength={7}
          spellCheck={false}
          readOnly={readOnly}
          onChange={(e) => change(e.currentTarget.value.trim())}
          style={{
            width: 110,
            height: 38,
            padding: "0 10px",
            border: "1px solid #8886",
            borderRadius: 4,
            background: "transparent",
            color: "inherit",
            font: "inherit",
          }}
        />
        {value && !readOnly && (
          <button
            type="button"
            onClick={() => change("")}
            style={{
              height: 38,
              padding: "0 12px",
              border: "1px solid #8886",
              borderRadius: 4,
              background: "transparent",
              color: "inherit",
              font: "inherit",
              cursor: "pointer",
            }}
          >
            Back to the original
          </button>
        )}
      </div>
    );
  };
