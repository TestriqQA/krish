import { company } from "@/content/site";

export const dynamic = "force-static";

/** Who gets the messages from the forms, as set in the CMS. Read by public/api/send.php on the web server. */
export const GET = () => Response.json({ enquiry: company.email, job: company.careersEmail ?? "" });
