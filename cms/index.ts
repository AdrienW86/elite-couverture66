import "server-only";
import type { PublishedPage } from "@code-v/cms-core";
import { createCms, staticSource, supabaseSource } from "@code-v/cms-next";
import { components } from "./components";
import { siteContent } from "./content";

const { CVCMS_SUPABASE_URL, CVCMS_SUPABASE_PUBLISHABLE_KEY, CVCMS_SITE_KEY } = process.env;

/** Vrai quand le site lit son contenu dans CODE-V CMS (variables serveur renseignées). */
export const cmsConnected = Boolean(CVCMS_SUPABASE_URL && CVCMS_SUPABASE_PUBLISHABLE_KEY && CVCMS_SITE_KEY);

export const cms = createCms({
  components,
  source: cmsConnected
    ? supabaseSource({ url: CVCMS_SUPABASE_URL!, publishableKey: CVCMS_SUPABASE_PUBLISHABLE_KEY!, siteKey: CVCMS_SITE_KEY! })
    : staticSource(siteContent),
});

const fallback = staticSource(siteContent);

/**
 * Page publiée dans le CMS. Si elle n'existe pas encore ou si le CMS ne répond
 * pas, le site affiche son contenu d'origine : il ne tombe jamais en erreur.
 */
export async function getCmsPage(path: string): Promise<PublishedPage> {
  try {
    const page = await cms.getPage(path);
    if (page) return page;
  } catch (error) {
    console.error(`[cvcms] lecture de ${path} impossible, contenu d'origine affiché`, error);
  }
  const page = await fallback.getPage(path);
  if (!page) throw new Error(`Aucun contenu d'origine pour ${path}`);
  return page;
}
