import { orderRankField, orderRankOrdering } from "@sanity/orderable-document-list";
import { defineArrayMember, defineField, defineType } from "sanity";
import { cards, choice, consent, icon, line, lines, networkReference, pairs, paragraph, paragraphs, photo, picture, slug, videoFile } from "./helpers";

/* Lists that the team can add to, sort by dragging, and remove from. */

/* ------------------------------------------------------------------ Homepage */

export const heroSlide = defineType({
  name: "heroSlide",
  title: "Hero slide",
  type: "document",
  orderings: [orderRankOrdering],
  fields: [
    orderRankField({ type: "heroSlide" }),
    line("tab", "Short name", { required: true, max: 12, description: 'One word under the banner, for example "Rail".' }),
    line("label", "Small line above the heading", { max: 50 }),
    line("titlePlain", "Heading, white part", { required: true, max: 24 }),
    line("titleGold", "Heading, gold part", { required: true, max: 24 }),
    paragraph("text", "Text", { required: true, max: 170 }),
    picture("image", "Picture", { required: true, description: "Landscape, at least 1920 × 1080 px, without text on it." }),
    picture("imagePhone", "Picture for phones", { description: "Upright, 1080 × 1350 px. Leave empty to use the picture above." }),
    videoFile("video", "Video", {
      description:
        "Optional. Plays without sound over the picture on tablets and computers; phones show the picture. MP4, landscape, 5 to 30 seconds, without text on it.",
      most: 15,
    }),
    line("buttonLabel", "Button text", { required: true, max: 28 }),
    defineField({
      name: "buttonTarget",
      title: "Where the button leads",
      type: "string",
      initialValue: "network",
      options: {
        list: [
          { title: "Media network", value: "network" },
          { title: "Media catalogue: MSRTC", value: "formats-msrtc" },
          { title: "Media catalogue: Central and Western Railway", value: "formats-railway" },
          { title: "Media catalogue: Central Railway", value: "formats-central-railway" },
          { title: "Media catalogue: Western Railway", value: "formats-western-railway" },
          { title: "Media catalogue: N.M.M.T.", value: "formats-nmmt" },
          { title: "Media catalogue: Nagpur Metro", value: "formats-nagpur-metro" },
          { title: "Media catalogue: all networks", value: "formats" },
          { title: "Placement guide", value: "placements" },
          { title: "Case studies", value: "case-studies" },
        ],
      },
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: { plain: "titlePlain", gold: "titleGold", subtitle: "tab", media: "image" },
    prepare: ({ plain, gold, subtitle, media }) => ({ title: [plain, gold].filter(Boolean).join(" "), subtitle, media }),
  },
});

export const testimonial = defineType({
  name: "testimonial",
  title: "Testimonial",
  type: "document",
  orderings: [orderRankOrdering],
  fields: [
    orderRankField({ type: "testimonial" }),
    paragraph("quote", "What they said", { required: true, max: 220, rows: 4, description: "The person's own words. Do not write or change them." }),
    line("name", "Name", { required: true }),
    line("role", "Designation"),
    line("company", "Company", { required: true }),
    picture("photo", "Photograph"),
    consent("consent", "The person agreed to be named here", "Please ask the person first."),
  ],
  preview: { select: { title: "name", subtitle: "company", media: "photo" } },
});

/* ------------------------------------------------------------------ Media */

export const network = defineType({
  name: "network",
  title: "Network",
  type: "document",
  orderings: [orderRankOrdering],
  fields: [
    orderRankField({ type: "network" }),
    line("name", "Short name", { required: true, description: "Name the transport authority in text only. Do not use its logo in pictures." }),
    slug("name"),
    line("fullName", "Full name", { required: true }),
    choice("mode", "Kind of transport", ["Bus", "Train", "Metro"]),
    ...icon(),
    line("region", "Region"),
    line("headline", "Heading", { required: true }),
    paragraph("blurb", "Text", { required: true }),
    line("scaleValue", "Main number", { required: true, description: 'For example "960".' }),
    line("scaleUnit", "What the main number counts", { required: true, description: 'For example "in-train screens".' }),
    pairs("facts", "Facts", ["label", "Label"], ["value", "Value"], { max: 4 }),
    line("coverage", "Where it runs", { description: "One line for the coverage list." }),
    picture("image", "Main picture", { required: true }),
    picture("panel", "Picture on the homepage", { description: "Leave empty to use the main picture." }),
    defineField({ name: "gallery", title: "More pictures", type: "array", of: [photo()], options: { layout: "grid" }, validation: (rule) => rule.max(6) }),
  ],
  preview: { select: { title: "name", subtitle: "headline", media: "image" } },
});

export const mediaFormat = defineType({
  name: "mediaFormat",
  title: "Media format",
  type: "document",
  orderings: [orderRankOrdering],
  fields: [
    orderRankField({ type: "mediaFormat" }),
    line("name", "Name", { required: true }),
    line("short", "Short name", { required: true, max: 26 }),
    slug("name"),
    networkReference(),
    choice(
      "status",
      "Status",
      [
        { title: "Available", value: "available" },
        { title: "Coming soon", value: "coming-soon" },
      ],
      { initialValue: "available" },
    ),
    choice("kind", "Kind", ["Static", "Digital", "Wrap"]),
    choice("placement", "Placement", ["Station", "Exterior", "Interior"]),
    defineField({
      name: "regions",
      title: "Regions",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      options: {
        list: [
          { title: "Statewide", value: "statewide" },
          { title: "Mumbai", value: "mumbai" },
          { title: "Navi Mumbai", value: "navi-mumbai" },
          { title: "Nagpur", value: "nagpur" },
          { title: "Mumbai to Surat", value: "surat-corridor" },
        ],
      },
    }),
    paragraph("summary", "Text", { required: true }),
    line("scale", "Main number", { description: 'For example "960 screens".' }),
    pairs("specs", "Specifications", ["label", "Label"], ["value", "Value"], { description: "Sizes, quantities, minimum booking. No rates." }),
    picture("image", "Picture", { required: true }),
  ],
  preview: { select: { title: "name", subtitle: "network.name", media: "image" } },
});

export const groundPhoto = defineType({
  name: "groundPhoto",
  title: "Photo on the ground",
  type: "document",
  orderings: [orderRankOrdering],
  fields: [
    orderRankField({ type: "groundPhoto" }),
    picture("image", "Photograph", { required: true }),
    line("city", "City"),
    line("place", "Bus stand, station or depot"),
    line("format", "Media format", { description: 'For example "Bus-stand boards".' }),
    networkReference(),
    defineField({
      name: "featured",
      title: "Keep off the MSRTC case study",
      type: "boolean",
      initialValue: false,
      // It chose the photos of "Seen in transit", a homepage section that the client removed on 30 December 2026.
      hidden: true,
    }),
  ],
  preview: {
    select: { city: "city", place: "place", network: "network.name", media: "image" },
    prepare: ({ city, place, network, media }) => ({ title: [city, place].filter(Boolean).join(", ") || network, subtitle: network, media }),
  },
});

export const town = defineType({
  name: "town",
  title: "Town on the map",
  type: "document",
  fields: [
    line("name", "Name", { required: true }),
    defineField({
      name: "location",
      title: "Position",
      type: "geopoint",
      description: "Right-click on the town in Google Maps and copy the two numbers.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "networks",
      title: "Networks",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "network" }] })],
      validation: (rule) => rule.required().min(1).unique(),
    }),
    defineField({ name: "major", title: "Large town (bigger dot and name)", type: "boolean", initialValue: false }),
    defineField({
      name: "label",
      title: "Name is written",
      type: "string",
      initialValue: "right",
      options: {
        list: [
          { title: "Left of the dot", value: "left" },
          { title: "Right of the dot", value: "right" },
          { title: "Above", value: "top" },
          { title: "Below", value: "bottom" },
        ],
      },
    }),
  ],
  preview: { select: { title: "name" } },
});

/* ------------------------------------------------------------------ Case studies */

export const caseStudy = defineType({
  name: "caseStudy",
  title: "Case study",
  type: "document",
  orderings: [orderRankOrdering],
  groups: [
    { name: "card", title: "Card and heading", default: true },
    { name: "story", title: "Story" },
    { name: "media", title: "Media and steps" },
  ],
  fields: [
    orderRankField({ type: "caseStudy" }),
    line("title", "Title", { required: true, max: 50, group: "card" }),
    slug("title", "card"),
    networkReference("card"),
    line("kind", "Kind of campaign", { required: true, description: 'For example "Train wrap".', group: "card" }),
    paragraph("summary", "Short text", { required: true, max: 160, group: "card" }),
    picture("image", "Main picture", { required: true, group: "card" }),
    pairs("facts", "Three numbers", ["value", "Number"], ["label", "What it counts"], { max: 3, group: "card" }),
    consent("permission", "The advertiser agreed to be shown here, or this is our own work", "Please get the advertiser's written permission first.", "card"),
    paragraph("draftNote", "Note for reviewers", { description: "Shown on the page with a Draft label. Empty this when the text is final.", group: "card" }),
    paragraph("intro", "The story in short", { required: true, group: "story" }),
    pairs("brief", "Campaign details", ["label", "Label"], ["value", "Value"], {
      description: "Advertiser, aim, audience, media, where, duration.",
      group: "story",
    }),
    paragraphs("task", "The task", { group: "story" }),
    paragraphs("idea", "The idea", { group: "story" }),
    paragraphs("work", "The work", { group: "story" }),
    paragraphs("result", "The result", { description: "Only results that the advertiser has confirmed.", group: "story" }),
    defineField({
      name: "media",
      title: "What we used",
      type: "array",
      group: "media",
      of: [
        defineArrayMember({
          type: "object",
          name: "usedMedia",
          fields: [
            line("title", "Name", { required: true }),
            line("detail", "Quantity or size"),
            paragraph("text", "Why it was chosen"),
            picture("image", "Picture", { required: true }),
          ],
          preview: { select: { title: "title", subtitle: "detail", media: "image" } },
        }),
      ],
      validation: (rule) => rule.max(4),
    }),
    line("stepsTitle", "Heading above the steps", { description: 'Leave empty for "How it ran".', group: "media" }),
    cards("steps", "Steps", { when: "When", max: 4, group: "media" }),
    cards("tips", "Tips for a similar campaign", { max: 4, group: "media" }),
  ],
  preview: { select: { title: "title", subtitle: "network.name", media: "image" } },
});

/* ------------------------------------------------------------------ Team and Life at Krish */

export const person = defineType({
  name: "person",
  title: "Team member",
  type: "document",
  orderings: [orderRankOrdering],
  fields: [
    orderRankField({ type: "person" }),
    line("name", "Name", { required: true }),
    line("role", "Designation", { required: true }),
    choice(
      "level",
      "Shown in",
      [
        { title: "Leadership", value: "leadership" },
        { title: "Team", value: "team" },
      ],
      { initialValue: "team" },
    ),
    picture("photo", "Photograph", { description: "Upright, at least 900 × 1100 px, with a plain background." }),
    paragraph("bio", "Short profile", { required: true, max: 180 }),
    line("experience", "Experience", { description: 'For example "20+ years of experience".' }),
    defineField({ name: "linkedin", title: "LinkedIn", type: "url" }),
    lines("points", "Responsibilities or skills", { max: 3, description: "Up to three short points." }),
  ],
  preview: { select: { title: "name", subtitle: "role", media: "photo" } },
});

export const lifeCategory = defineType({
  name: "lifeCategory",
  title: "Life at Krish: section",
  type: "document",
  orderings: [orderRankOrdering],
  fields: [
    orderRankField({ type: "lifeCategory" }),
    line("title", "Title", { required: true, max: 26 }),
    slug(),
    line("text", "Short text", { required: true, max: 60 }),
    ...icon(),
    picture("cover", "Cover picture", { description: "Leave empty to use the first photograph of the newest event." }),
  ],
  preview: { select: { title: "title", subtitle: "text", media: "cover" } },
});

export const lifeEvent = defineType({
  name: "lifeEvent",
  title: "Event",
  type: "document",
  orderings: [{ name: "newest", title: "Newest first", by: [{ field: "date", direction: "desc" }] }],
  fields: [
    line("title", "Heading", { required: true }),
    defineField({ name: "category", title: "Section", type: "reference", to: [{ type: "lifeCategory" }], validation: (rule) => rule.required() }),
    defineField({ name: "date", title: "Date", type: "date", options: { dateFormat: "D MMMM YYYY" } }),
    paragraph("text", "Two or three lines about the event", { required: true, max: 260 }),
    defineField({
      name: "media",
      title: "Photographs and videos",
      type: "array",
      description: "The first photograph is the cover. Use only pictures of Krish's own events.",
      options: { layout: "grid" },
      of: [
        photo(),
        defineArrayMember({
          type: "object",
          name: "video",
          title: "Video",
          fields: [
            line("title", "Title", { required: true }),
            defineField({
              name: "youtube",
              title: "YouTube link",
              type: "url",
              description: "Best for long videos. Upload the video to YouTube first (it can be unlisted), then paste the link here.",
              validation: (rule) =>
                rule.custom((value, context) => {
                  if (value) return /^https:\/\/(www\.|m\.)?(youtube\.com|youtu\.be)\//.test(value) ? true : "Please paste a link from YouTube.";
                  const { file } = (context.parent ?? {}) as { file?: { asset?: unknown } };
                  return file?.asset ? true : "Please paste a YouTube link, or upload a video below.";
                }),
            }),
            videoFile("file", "Or upload the video here", { description: "MP4, for short videos. Only used when there is no YouTube link.", most: 60 }),
            picture("poster", "Picture before the video starts"),
          ],
          preview: { select: { title: "title", subtitle: "youtube", media: "poster" } },
        }),
      ],
      validation: (rule) => rule.required().min(1),
    }),
  ],
  preview: { select: { title: "title", subtitle: "category.title", media: "media.0" } },
});

/* ------------------------------------------------------------------ Careers */

export const jobOpening = defineType({
  name: "jobOpening",
  title: "Job opening",
  type: "document",
  orderings: [orderRankOrdering],
  fields: [
    orderRankField({ type: "jobOpening" }),
    line("title", "Job title", { required: true }),
    defineField({
      name: "open",
      title: "Open now",
      type: "boolean",
      initialValue: true,
      description: "Switch this off when the job is filled. It then disappears from the website.",
    }),
    defineField({
      name: "team",
      title: "Team",
      type: "string",
      options: {
        list: ["Sales and client servicing", "Media planning", "Production and installation", "Monitoring and maintenance", "Statewide field support"],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "place",
      title: "Place",
      type: "string",
      options: { list: ["Chh. Sambhajinagar", "Mumbai", "On the ground, statewide"] },
      validation: (rule) => rule.required(),
    }),
    line("experience", "Experience", { description: 'For example "2 to 4 years".' }),
    defineField({ name: "type", title: "Type", type: "string", options: { list: ["Full time", "Part time", "Contract", "Internship"] } }),
    lines("lookingFor", "What we are looking for"),
  ],
  preview: {
    select: { title: "title", place: "place", open: "open" },
    prepare: ({ title, place, open }) => ({ title, subtitle: [open ? "Open" : "Closed", place].filter(Boolean).join(" · ") }),
  },
});

export const employeeStory = defineType({
  name: "employeeStory",
  title: "Employee story",
  type: "document",
  orderings: [orderRankOrdering],
  fields: [
    orderRankField({ type: "employeeStory" }),
    paragraph("quote", "What they said", { required: true, max: 220, rows: 4, description: "The person's own words." }),
    line("name", "Name", { required: true }),
    line("role", "Team or designation", { required: true }),
    picture("photo", "Photograph"),
    consent("consent", "The person agreed to be shown here", "Please ask the person first."),
  ],
  preview: { select: { title: "name", subtitle: "role", media: "photo" } },
});

/* ------------------------------------------------------------------ Questions */

export const question = defineType({
  name: "question",
  title: "Question and answer",
  type: "document",
  orderings: [orderRankOrdering],
  fields: [
    orderRankField({ type: "question" }),
    line("question", "Question", { required: true }),
    paragraph("answer", "Answer", { required: true, rows: 5 }),
    choice(
      "topic",
      "Shown on",
      [
        { title: "Homepage", value: "advertising" },
        { title: "Careers page", value: "careers" },
      ],
      { initialValue: "advertising" },
    ),
    defineField({
      name: "onContact",
      title: "Also show on the Contact page",
      type: "boolean",
      initialValue: false,
      hidden: ({ document }) => document?.topic !== "advertising",
    }),
  ],
  preview: { select: { title: "question", subtitle: "topic" } },
});

export const collectionTypes = [
  heroSlide,
  testimonial,
  network,
  mediaFormat,
  groundPhoto,
  town,
  caseStudy,
  person,
  lifeCategory,
  lifeEvent,
  jobOpening,
  employeeStory,
  question,
];
