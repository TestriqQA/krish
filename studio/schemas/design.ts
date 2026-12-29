import { defineField, defineType } from "sanity";
import { colourInput } from "../components/ColourInput";

/* The look of the whole website. An empty field keeps the original design. src/content/theme.ts turns this into CSS. */

const HEX = /^#[0-9a-f]{6}$/i;

/** How well two colours can be told apart, from 1 to 21 (WCAG contrast ratio). */
function contrast(a: string, b: string) {
  const light = (hex: string) => {
    const [r, g, bl] = [1, 3, 5].map((i) => {
      const c = parseInt(hex.slice(i, i + 2), 16) / 255;
      return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [x, y] = [light(a), light(b)];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

/** A colour that is refused when the text on it (`against`) could no longer be read. */
const colour = (name: string, title: string, original: string, against: string, least: number, advice: string, description: string) =>
  defineField({
    name,
    title,
    type: "string",
    group: "colours",
    description,
    components: { input: colourInput(original) },
    validation: (rule) =>
      rule.custom((value) => {
        if (!value) return true;
        if (!HEX.test(value)) return "Please pick a colour, or write its code like this: #693391";
        return contrast(value, against) >= least ? true : advice;
      }),
  });

const pick = (name: string, title: string, group: string, list: { title: string; value: string }[], description?: string) =>
  defineField({ name, title, type: "string", group, description, options: { list, layout: "radio", direction: "horizontal" } });

/** Catches the mistakes that would break the whole website, not only the part that was meant. */
function checkCss(value: string | undefined) {
  if (!value) return true;
  if (value.includes("<")) return "Only CSS here, no HTML.";
  if (/@import|@charset/i.test(value)) return "@import does not work here.";
  let depth = 0;
  for (const sign of value.replace(/\/\*[\s\S]*?\*\/|"[^"\n]*"|'[^'\n]*'/g, "")) {
    if (sign === "{") depth++;
    if (sign === "}" && --depth < 0) return "There is a } too many.";
  }
  return depth === 0 ? true : "A } is missing.";
}

export const websiteDesign = defineType({
  name: "websiteDesign",
  title: "Website design",
  type: "document",
  groups: [
    { name: "colours", title: "Colours", default: true },
    { name: "text", title: "Text and corners" },
    { name: "css", title: "CSS (developers)" },
  ],
  fields: [
    colour(
      "main",
      "Main colour",
      "#693391",
      "#ffffff",
      4.5,
      "This colour is too light: the white text on it could not be read. Please pick a darker one.",
      "Buttons in the header, panels and highlights. All lighter and darker shades follow by themselves.",
    ),
    colour(
      "accent",
      "Accent colour",
      "#ffc905",
      "#1b0c2b",
      7,
      "This colour is too dark: the dark text on it could not be read. Please pick a lighter one.",
      "Yellow buttons, the coloured half of headings and small lines above them.",
    ),
    colour(
      "background",
      "Background",
      "#120a1c",
      "#ffffff",
      14,
      "The background has to stay dark, because the text on it is white. Please pick a darker one.",
      "The dark background of every page. Cards and sections follow by themselves.",
    ),
    pick("headingWeight", "Headings: thickness", "text", [
      { title: "Medium", value: "600" },
      { title: "Bold (original)", value: "700" },
      { title: "Extra bold", value: "800" },
    ]),
    pick("headingLetters", "Headings: letters", "text", [
      { title: "CAPITALS (original)", value: "capitals" },
      { title: "Normal", value: "normal" },
    ]),
    pick("headingSize", "Headings: size", "text", [
      { title: "Smaller", value: "small" },
      { title: "Original", value: "original" },
      { title: "Larger", value: "large" },
    ]),
    pick("textSize", "Text: size", "text", [
      { title: "Smaller", value: "small" },
      { title: "Original", value: "original" },
      { title: "Larger", value: "large" },
    ]),
    pick("corners", "Corners of cards and pictures", "text", [
      { title: "Round (original)", value: "round" },
      { title: "Slightly round", value: "slight" },
      { title: "Square", value: "square" },
    ]),
    defineField({
      name: "css",
      title: "Extra CSS",
      type: "text",
      rows: 14,
      group: "css",
      description:
        "Only for a web developer. These rules come after the website's own CSS and apply to every page. A wrong rule can hide or break parts of the website: empty this field and publish to undo it.",
      validation: (rule) => rule.max(20000).custom(checkCss),
    }),
  ],
  preview: { prepare: () => ({ title: "Website design" }) },
});
