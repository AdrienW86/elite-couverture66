import type { Metadata } from "next";
import { EditorClient } from "./editor-client";

export const metadata: Metadata = { title: "Modifier le site", robots: { index: false, follow: false } };

/** Éditeur visuel CODE-V CMS (connexion du client requise). */
export default function EditorPage() {
  return <EditorClient />;
}
