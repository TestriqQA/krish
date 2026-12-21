import { defineCliConfig } from "sanity/cli";

/** The project ID is public: it is part of every request the website makes. Never put a token in this folder. */
export default defineCliConfig({
  api: { projectId: "j55ydkls", dataset: "production" },
  /** The Studio at https://krish-outdoor-media.sanity.studio. Publish a new version of it with `npm run deploy`. */
  deployment: { appId: "a8idjd4devgnwlw42i9kay7l" },
});
