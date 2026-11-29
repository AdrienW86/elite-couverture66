import { createRevalidateHandler } from "@code-v/cms-next/revalidate";

/** Appelé par CODE-V CMS après une publication (secret : CVCMS_REVALIDATE_SECRET). */
export const POST = createRevalidateHandler({ secret: process.env.CVCMS_REVALIDATE_SECRET });
