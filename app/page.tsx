import { cms, getCmsPage } from "@/cms";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "Élite Couverture 66 — L’atelier des toitures à Perpignan",
  "Couverture, rénovation, zinguerie et entretien de toiture à Perpignan et dans les Pyrénées-Orientales. Un projet étudié avec attention, un devis adapté.",
  "/",
);

/** Page d'accueil : contenu modifiable dans CODE-V CMS (éditeur sur /cvcms). */
export default async function Home() {
  const page = await getCmsPage("/");
  return (
    <main id="contenu">
      <cms.Content page={page} />
    </main>
  );
}
