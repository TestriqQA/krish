import { orderableDocumentListDeskItem } from "@sanity/orderable-document-list";
import type { StructureResolver } from "sanity/structure";

/** The menu on the left, in the order of the website. */
export const structure: StructureResolver = (S, context) => {
  const sorted = (type: string, title: string) => orderableDocumentListDeskItem({ type, title, S, context });
  const group = (title: string, items: Parameters<ReturnType<typeof S.list>["items"]>[0]) =>
    S.listItem().title(title).id(title.toLowerCase().replace(/\W+/g, "-")).child(S.list().title(title).items(items));

  return S.list()
    .title("Website")
    .items([
      group("Homepage", [sorted("heroSlide", "Hero slides"), S.listItem().singleton("homePage"), sorted("testimonial", "Testimonials")]),
      group("Media", [
        sorted("network", "Networks"),
        sorted("mediaFormat", "Formats"),
        sorted("groundPhoto", "Bus stand photos (MSRTC case study)"),
        S.documentTypeListItem("town").title("Towns on the map"),
      ]),
      sorted("caseStudy", "Case studies"),
      S.listItem().singleton("aboutPage"),
      group("Team", [S.listItem().singleton("teamPage"), sorted("person", "People")]),
      group("Life at Krish", [S.documentTypeListItem("lifeEvent").title("Events"), sorted("lifeCategory", "Sections")]),
      group("Careers", [S.listItem().singleton("careersPage"), sorted("jobOpening", "Job openings"), sorted("employeeStory", "Employee stories")]),
      sorted("question", "Questions and answers"),
      S.divider(),
      S.listItem().singleton("contactPage"),
      S.listItem().singleton("companyDetails"),
      S.listItem().singleton("websiteDesign"),
    ]);
};
