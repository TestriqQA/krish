import { visionTool } from "@sanity/vision";
import { defineConfig, defineSingleton } from "sanity";
import { structureTool } from "sanity/structure";
import { collectionTypes } from "./schemas/collections";
import { pageTypes } from "./schemas/pages";
import { structure } from "./structure";

/**
 * The CMS for the Krish Outdoor Media website.
 * The dataset is public: anyone can read what is published. Never add fields for rates, CVs or private contact details.
 */
export default defineConfig({
  name: "krish",
  title: "Krish Outdoor Media",
  projectId: "j55ydkls",
  dataset: "production",
  schema: { types: [...pageTypes, ...collectionTypes] },
  document: { singletons: pageTypes.map((type) => defineSingleton({ documentId: type.name, schemaType: type.name, title: type.title })) },
  plugins: [structureTool({ title: "Content", structure }), ...(process.env.NODE_ENV === "development" ? [visionTool()] : [])],
});
