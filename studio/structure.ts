import { orderableDocumentListDeskItem } from "@sanity/orderable-document-list";
import type { StructureResolver } from "sanity/structure";

/** The menu on the left, in the order of the website. */
export const structure: StructureResolver = (S, context) => {
  const sorted = (type: string, title: string, filter?: string) => orderableDocumentListDeskItem({ type, title, filter, S, context });
  const group = (title: string, items: Parameters<ReturnType<typeof S.list>["items"]>[0]) =>
    S.listItem().title(title).id(title.toLowerCase().replace(/\W+/g, "-")).child(S.list().title(title).items(items));

  return S.list()
    .title("Website")
    .items([
      group("Homepage", [sorted("heroSlide", "Hero slides"), S.listItem().singleton("homePage"), sorted("testimonial", "Testimonials")]),
      group("Media", [
        sorted("network", "Networks"),
        sorted("mediaFormat", "Formats"),
        // only the photos that the website shows; the ones of the removed section "Seen in transit" stay in the CMS
        sorted("groundPhoto", "Bus stand photos (MSRTC case study)", 'featured != true && (!defined(network) || network->slug.current == "msrtc")'),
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
