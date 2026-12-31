import { defineArrayMember, defineField, defineType } from "sanity";
import { websiteDesign } from "./design";
import { cards, icons, line, lines, logo, pairs, paragraph, paragraphs, photo, picture, unused } from "./helpers";

/* One form per page. There is exactly one of each, see `singletons` in sanity.config.ts. */

export const companyDetails = defineType({
  name: "companyDetails",
  title: "Company details",
  type: "document",
  fields: [
    line("legalName", "Company name", { required: true }),
    line("brand", "Brand name", { required: true }),
    line("tagline", "Tagline"),
    logo("logo", "Logo", "In the header, the footer and on the About page, always on white. SVG is best; otherwise a PNG at least 1200 px wide."),
    logo("logoMark", "Small logo", "Only the K sign, for the round picture on the Team page. SVG or PNG."),
    logo("tabIcon", "Icon in the browser tab", "Square, SVG or a PNG of at least 192 × 192 px."),
    line("phone", "Phone number", { required: true, description: "As it should be read, for example +91 98500 99958." }),
    line("whatsapp", "WhatsApp number", { required: true, description: "Only digits, with the country code: 919850099958." }),
    line("email", "Email address for enquiries", { required: true, description: "The enquiry form sends to this address, and the website shows it." }),
    line("careersEmail", "Email address for job applications", {
      description: "The form on the Careers page sends to this address, and the page shows it. While this is empty, that form cannot send.",
    }),
    defineField({
      name: "corporateSite",
      title: "Corporate website",
      type: "url",
      description: "Address of the Krish Intratrade website. The website shows a link to it as soon as this is filled in.",
    }),
    defineField({
      name: "offices",
      title: "Offices",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "office",
          fields: [
            line("label", "Name", { required: true }),
            unused(line("city", "City")),
            lines("address", "Address", { description: "One entry per line of the address." }),
          ],
          preview: { select: { title: "label", subtitle: "address.0" } },
        }),
      ],
    }),
    defineField({
      name: "social",
      title: "Social media",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "socialLink",
          fields: [
            defineField({
              name: "name",
              title: "Name",
              type: "string",
              options: { list: ["LinkedIn", "Instagram", "Facebook"] },
              validation: (rule) => rule.required(),
            }),
            defineField({ name: "url", title: "Link", type: "url", validation: (rule) => rule.required() }),
          ],
          preview: { select: { title: "name", subtitle: "url" } },
        }),
      ],
    }),
    line("busStands", "Number of bus stands with Krish boards", { description: 'Used in several texts on the website, for example "420+".' }),
    line("districts", "Number of districts", { description: 'Used together with the number above, for example "35".' }),
    paragraph("disclaimer", "Note at the bottom of every page"),
  ],
  preview: { prepare: () => ({ title: "Company details" }) },
});

export const homePage = defineType({
  name: "homePage",
  title: "Homepage texts",
  type: "document",
  fields: [
    defineField({
      name: "stats",
      title: "Numbers",
      type: "array",
      description: "The network in numbers. Use only numbers that Krish can prove.",
      of: [
        defineArrayMember({
          type: "object",
          name: "stat",
          fields: [line("value", "Number", { required: true }), line("label", "What it counts", { required: true }), line("detail", "Small line below")],
          preview: { select: { title: "value", subtitle: "label" } },
        }),
      ],
      validation: (rule) => rule.max(6),
    }),
    cards("strengths", "Why Krish", { icon: true, max: 5, description: "Five cards fit best. Without an icon, a card keeps the usual one." }),
    cards("process", "How it works", { max: 4 }),
    lines("sectors", "Industries we work for"),
    icons("placementIcons", "Placement guide: icons", [
      ["bus", "On a bus"],
      ["train", "On a local train"],
      ["station", "At a station"],
    ]),
    paragraph("aboutLead", "About Krish, first paragraph"),
    paragraph("aboutBody", "About Krish, second paragraph"),
  ],
  preview: { prepare: () => ({ title: "Homepage texts" }) },
});

export const aboutPage = defineType({
  name: "aboutPage",
  title: "About page",
  type: "document",
  fields: [
    paragraph("lead", "Opening text", { required: true }),
    picture("image", "Picture at the top", { description: "Landscape, at least 1600 × 1200 px." }),
    paragraphs("story", "Our story", { max: 2, description: "Two paragraphs. The first one is shown in larger letters." }),
    pairs("facts", "Facts", ["value", "Number or word"], ["label", "What it means"], { max: 4 }),
    cards("milestones", "Milestones", { when: "Year or period" }),
    cards("values", "Values"),
    defineField({
      name: "divisions",
      title: "Divisions of Krish Intratrade",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "division",
          fields: [
            line("title", "Name", { required: true }),
            lines("items", "What it does"),
            defineField({ name: "current", title: "This is the outdoor media division", type: "boolean", initialValue: false }),
          ],
          preview: { select: { title: "title" } },
        }),
      ],
    }),
    // sums of money are allowed here: they describe public projects, not our rates
    pairs("publicWork", "Public projects in numbers", ["value", "Number"], ["label", "What it counts"], { allowPrice: true }),
  ],
  preview: { prepare: () => ({ title: "About page" }) },
});

export const teamPage = defineType({
  name: "teamPage",
  title: "Team page texts",
  type: "document",
  fields: [
    paragraph("lead", "Opening text", { required: true }),
    pairs("facts", "Facts", ["value", "Number or word"], ["label", "What it means"], { max: 4 }),
    icons("workflowIcons", "How every campaign runs: icons", [
      ["planning", "Planning"],
      ["execution", "Execution"],
      ["monitoring", "Monitoring"],
      ["maintenance", "Maintenance"],
    ]),
    cards("functions", "Our teams", { icon: true }),
    paragraph("lifeLead", "Opening text of Life at Krish"),
  ],
  preview: { prepare: () => ({ title: "Team page texts" }) },
});

export const careersPage = defineType({
  name: "careersPage",
  title: "Careers page",
  type: "document",
  fields: [
    paragraph("lead", "Opening text", { required: true }),
    defineField({
      name: "wall",
      title: "Moving pictures at the top",
      type: "array",
      description: "Photographs and numbers in two columns: the first goes left, the second right, and so on. Upright pictures fit best.",
      of: [
        photo(),
        defineArrayMember({
          type: "object",
          name: "wallNumber",
          title: "Number",
          fields: [line("value", "Number", { required: true, max: 6 }), line("label", "What it counts", { required: true, max: 34 })],
          preview: { select: { title: "value", subtitle: "label" } },
        }),
      ],
      validation: (rule) => rule.custom((list) => (!list?.length || (list.length >= 4 && list.length <= 12) ? true : "Please use 4 to 12 entries.")),
    }),
    defineField({
      name: "day",
      title: "A day at Krish",
      type: "array",
      // "A day at Krish" left the website on 30 December 2026. Hidden, not deleted, so that the CMS keeps its content.
      hidden: true,
      of: [
        defineArrayMember({
          type: "object",
          name: "dayPart",
          fields: [
            line("when", "Time of day", { required: true }),
            line("title", "Heading", { required: true }),
            paragraph("text", "Text"),
            picture("image", "Picture"),
          ],
          preview: { select: { title: "title", subtitle: "when", media: "image" } },
        }),
      ],
      validation: (rule) => rule.max(4),
    }),
    { ...paragraph("fieldWork", "Text about work in the field"), hidden: true },
    lines("levels", "Career levels", { description: "From the first job upwards.", max: 5 }),
    cards("benefits", "Benefits", { icon: true }),
    cards("hiring", "How we hire", { icon: true, max: 4 }),
    defineField({
      name: "confirmed",
      title: "Levels, benefits and hiring steps are final",
      type: "boolean",
      initialValue: false,
      description: "The website shows these three parts only while this is on.",
    }),
  ],
  preview: { prepare: () => ({ title: "Careers page" }) },
});

export const contactPage = defineType({
  name: "contactPage",
  title: "Contact page",
  type: "document",
  fields: [paragraph("lead", "Opening text", { required: true }), cards("next", "What happens after an enquiry", { max: 3 })],
  preview: { prepare: () => ({ title: "Contact page" }) },
});

export const pageTypes = [companyDetails, homePage, aboutPage, teamPage, careersPage, contactPage, websiteDesign];
