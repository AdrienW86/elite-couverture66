"use server";
import { pageTag, SITE_TAG } from "@code-v/cms-next";
import { revalidatePath, revalidateTag } from "next/cache";

/** Rafraîchit la page juste après sa publication depuis l'éditeur. */
export async function revalidatePage(path: string) {
  if (typeof path !== "string" || !/^\/[a-z0-9\-/]*$/.test(path) || path.length > 300) return;
  revalidateTag(pageTag(path), { expire: 0 });
  revalidateTag(SITE_TAG, { expire: 0 });
  revalidatePath(path);
}
