import { defineArrayMember, defineField, type StringRule, type TextRule } from "sanity";

/** The website never shows a price: every path leads to "Request a quotation". This warns when one slips in. */
const PRICE = /(₹|\bRs\.?|\bINR)\s*\d/i;
const priceWarning = (value: string | undefined) =>
  value && PRICE.test(value) ? "This looks like a price. Rates are never shown on the website; visitors ask for a quotation instead." : true;

type Extra = { description?: string; required?: boolean; max?: number; group?: string; allowPrice?: boolean };

const checks = (rule: StringRule | TextRule, { required, max, allowPrice }: Extra) => {
  const base = rule as StringRule;
  return [
    ...(required ? [base.required()] : []),
    ...(max ? [base.max(max).warning(`Shorter is better here: up to ${max} characters fit the design.`)] : []),
    ...(allowPrice ? [] : [base.custom(priceWarning).warning()]),
  ];
};

/** One line of text. */
export const line = (name: string, title: string, extra: Extra = {}) =>
  defineField({ name, title, type: "string", description: extra.description, group: extra.group, validation: (rule) => checks(rule, extra) });

/** Two or more lines of text. */
export const paragraph = (name: string, title: string, extra: Extra & { rows?: number } = {}) =>
  defineField({
    name,
    title,
    type: "text",
    rows: extra.rows ?? 3,
    description: extra.description,
    group: extra.group,
    validation: (rule) => checks(rule, extra) as never,
  });

/** What every picture has besides the file: a description. */
const altField = defineField({
  name: "alt",
  title: "What does the picture show?",
  type: "string",
  description: "One short sentence for people who cannot see the picture, and for Google.",
  validation: (rule) =>
    rule.custom((value, context) => {
      const parent = context.parent as { asset?: unknown } | undefined;
      return parent?.asset && !value ? "Please describe the picture in one short sentence." : true;
    }),
});
const pictureOptions = { hotspot: true, accept: "image/jpeg,image/png,image/webp" };

/** A picture with its description. In the crop tool, drag the circle to the part that must stay visible. */
export const picture = (name: string, title: string, extra: { description?: string; required?: boolean; group?: string } = {}) =>
  defineField({
    name,
    title,
    type: "image",
    group: extra.group,
    description: extra.description,
    options: pictureOptions,
    fields: [altField],
    validation: (rule) => (extra.required ? rule.required().assetRequired() : rule),
  });

/** A photograph inside a list. */
export const photo = () => defineArrayMember({ name: "photo", title: "Photograph", type: "image", options: pictureOptions, fields: [altField] });

/** A list of short texts. */
export const lines = (name: string, title: string, extra: { description?: string; max?: number; group?: string } = {}) =>
  defineField({
    name,
    title,
    type: "array",
    group: extra.group,
    description: extra.description,
    of: [defineArrayMember({ type: "string" })],
    validation: (rule) => (extra.max ? rule.max(extra.max) : rule),
  });

/** A list of paragraphs. */
export const paragraphs = (name: string, title: string, extra: { description?: string; group?: string } = {}) =>
  defineField({ name, title, type: "array", group: extra.group, description: extra.description, of: [defineArrayMember({ type: "text", rows: 3 })] });

/** A list of pairs, for example "960" and "screens inside trains". */
export const pairs = (
  name: string,
  title: string,
  first: [name: string, title: string],
  second: [name: string, title: string],
  extra: { description?: string; max?: number; group?: string; allowPrice?: boolean } = {},
) =>
  defineField({
    name,
    title,
    type: "array",
    group: extra.group,
    description: extra.description,
    of: [
      defineArrayMember({
        type: "object",
        name: "pair",
        fields: [
          line(first[0], first[1], { required: true, allowPrice: extra.allowPrice }),
          line(second[0], second[1], { required: true, allowPrice: extra.allowPrice }),
        ],
        preview: { select: { title: first[0], subtitle: second[0] } },
      }),
    ],
    validation: (rule) => (extra.max ? rule.max(extra.max) : rule),
  });

/** The icons that exist on the website. */
export const icon = () =>
  defineField({
    name: "icon",
    title: "Icon",
    type: "string",
    options: {
      list: [
        { title: "People", value: "users" },
        { title: "Route", value: "route" },
        { title: "Layers", value: "layers" },
        { title: "Eye", value: "eye" },
        { title: "Map pin", value: "pin" },
        { title: "Calendar", value: "calendar" },
        { title: "Shield", value: "shield" },
        { title: "Megaphone", value: "megaphone" },
        { title: "Paper plane", value: "send" },
        { title: "Phone", value: "phone" },
        { title: "Tick", value: "check" },
      ],
    },
  });

/** A list of cards with a heading and a text, and an icon or a date where the design has one. */
export const cards = (name: string, title: string, extra: { description?: string; icon?: boolean; when?: string; max?: number; group?: string } = {}) =>
  defineField({
    name,
    title,
    type: "array",
    group: extra.group,
    description: extra.description,
    of: [
      defineArrayMember({
        type: "object",
        name: "card",
        fields: [
          ...(extra.when ? [line("when", extra.when, { required: true })] : []),
          line("title", "Heading", { required: true }),
          paragraph("text", "Text"),
          ...(extra.icon ? [icon()] : []),
        ],
        preview: { select: { title: "title", subtitle: "text" } },
      }),
    ],
    validation: (rule) => (extra.max ? rule.max(extra.max) : rule),
  });

/** A choice between a few values, shown as buttons. */
export const choice = (
  name: string,
  title: string,
  list: (string | { title: string; value: string })[],
  extra: { initialValue?: string; group?: string } = {},
) =>
  defineField({
    name,
    title,
    type: "string",
    group: extra.group,
    initialValue: extra.initialValue,
    options: { list, layout: "radio", direction: "horizontal" },
    validation: (rule) => rule.required(),
  });

/** The page address, made from the title. */
export const slug = (source = "title", group?: string) =>
  defineField({
    name: "slug",
    title: "Page address",
    type: "slug",
    group,
    description: "The last part of the web address. Press Generate, and do not change it after the page is live.",
    options: { source, maxLength: 60 },
    validation: (rule) => rule.required(),
  });

export const networkReference = (group?: string) =>
  defineField({ name: "network", title: "Network", type: "reference", group, to: [{ type: "network" }], validation: (rule) => rule.required() });

/** People are shown only with their agreement. */
export const consent = (name: string, title: string, message: string, group?: string) =>
  defineField({
    name,
    title,
    type: "boolean",
    group,
    initialValue: false,
    validation: (rule) => rule.custom((value) => (value ? true : message)),
  });
