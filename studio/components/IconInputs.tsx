import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { set, unset, useDataset, useProjectId, type ObjectInputProps, type StringInputProps } from "sanity";
import { Icon, type IconChoice, type IconName } from "../../src/components/shared/Icon";
import { iconPicture } from "../../src/components/shared/ownIcon";
import { ICONS } from "../schemas/icons";
import { checkIcon, iconAddress, readIcon } from "./checkIcon";

const button: CSSProperties = {
  minHeight: 38,
  padding: "0 12px",
  border: "1px solid #8886",
  borderRadius: 4,
  background: "transparent",
  color: "inherit",
  font: "inherit",
  cursor: "pointer",
};
const known = ICONS.flatMap((g) => g.icons);

/** An icon as the website shows it: yellow, in a ring, on the dark background. */
const OnWebsite = ({ children }: { children: ReactNode }) => (
  <span style={{ display: "inline-grid", placeItems: "center", padding: 8, borderRadius: 8, background: "#120a1c", color: "#ffc905" }}>
    <span style={{ display: "grid", placeItems: "center", width: 48, height: 48, border: "1px solid #ffc90580", borderRadius: "50%" }}>{children}</span>
  </span>
);

/** Shows the chosen icon; the whole list opens on request, because some forms have several of these. */
export function IconPicker({ value, onChange, readOnly, elementProps }: StringInputProps) {
  const [open, setOpen] = useState(false);
  const chosen = known.find(([name]) => name === value);
  const pick = (name: IconName) => {
    onChange(set(name));
    setOpen(false);
  };
  return (
    <div>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10 }}>
        {chosen && (
          <OnWebsite>
            <Icon name={chosen[0]} size={24} />
          </OnWebsite>
        )}
        <span>{chosen ? chosen[1] : "The usual icon"}</span>
        {!readOnly && (
          <button {...elementProps} type="button" aria-expanded={open} onClick={() => setOpen(!open)} style={button}>
            {open ? "Close the list" : "Choose an icon"}
          </button>
        )}
        {value && !readOnly && (
          <button type="button" onClick={() => onChange(unset())} style={button}>
            Back to the usual icon
          </button>
        )}
      </div>
      {open &&
        ICONS.map(({ group, icons }) => (
          <div key={group} role="group" aria-label={group} style={{ marginTop: 16 }}>
            <div style={{ marginBottom: 8, fontSize: 13, opacity: 0.75 }}>{group}</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(84px, 1fr))", gap: 6 }}>
              {icons.map(([name, title]) => (
                <button
                  key={name}
                  type="button"
                  aria-pressed={name === value}
                  onClick={() => pick(name)}
                  style={{
                    ...button,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 6,
                    padding: "10px 4px",
                    fontSize: 12,
                    ...(name === value && { outline: "2px solid #693391", outlineOffset: -1 }),
                  }}
                >
                  <Icon name={name} size={24} />
                  {title}
                </button>
              ))}
            </div>
          </div>
        ))}
    </div>
  );
}

/** The normal upload field, and below it how the drawing will look next to one of the website's own icons. */
export function OwnIconInput(props: ObjectInputProps) {
  const ref = (props.value as { asset?: { _ref?: string } } | undefined)?.asset?._ref;
  const file = iconAddress(ref, { projectId: useProjectId(), dataset: useDataset() });
  const url = file?.svg ? file.url : undefined;
  const [shown, setShown] = useState<{ url: string; svg: string }>();

  useEffect(() => {
    if (!url) return;
    let current = true;
    readIcon(url)
      .then(async (svg) => ({ svg, verdict: await checkIcon(svg) }))
      .then(
        ({ svg, verdict }) => current && !verdict.problem && setShown({ url, svg }),
        () => {}, // the check below the field says what is wrong
      );
    return () => {
      current = false;
    };
  }, [url]);

  return (
    <div>
      {props.renderDefault(props)}
      {shown && shown.url === url && (
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12, marginTop: 12 }}>
          <OnWebsite>
            <Drawing svg={shown.svg} />
          </OnWebsite>
          <span>On the website</span>
          <OnWebsite>
            <Icon name={"bus" satisfies IconChoice} size={24} />
          </OnWebsite>
          <span style={{ opacity: 0.75 }}>One of the usual icons, to compare</span>
        </div>
      )}
    </div>
  );
}

/** The same as an uploaded icon in Icon.tsx, whose CSS class does not exist here. */
const Drawing = ({ svg }: { svg: string }) => (
  <span aria-hidden="true" style={{ width: 24, height: 24, background: "currentColor", mask: `${iconPicture(svg, 1.6)} center / contain no-repeat` }} />
);
