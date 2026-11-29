"use client";
import { AuthGate, CmsEditor, localBackend, supabaseBackend } from "@code-v/cms-editor";
import { createClient } from "@supabase/supabase-js";
import { useMemo } from "react";
import { components } from "@/cms/components";
import { siteContent } from "@/cms/content";
import { revalidatePage } from "./actions";

const SUPABASE_URL = process.env.NEXT_PUBLIC_CVCMS_SUPABASE_URL;
const SUPABASE_KEY = process.env.NEXT_PUBLIC_CVCMS_SUPABASE_PUBLISHABLE_KEY;
const SITE_ID = process.env.NEXT_PUBLIC_CVCMS_SITE_ID;

function initialPath(): string | undefined {
  if (typeof window === "undefined") return undefined;
  return new URLSearchParams(window.location.search).get("page") ?? undefined;
}

/**
 * Avec les variables NEXT_PUBLIC_CVCMS_* : connexion du client, enregistrement
 * dans CODE-V CMS. Sans : mode essai, les modifications restent dans le navigateur.
 */
export function EditorClient() {
  const path = useMemo(() => initialPath(), []);
  const supabase = useMemo(
    () => (SUPABASE_URL && SUPABASE_KEY && SITE_ID ? createClient(SUPABASE_URL, SUPABASE_KEY) : null),
    [],
  );

  if (!supabase || !SITE_ID) return <LocalEditor initialPath={path} />;

  return (
    <AuthGate client={supabase} siteName={siteContent.name}>
      {(_session, signOut) => (
        <CmsEditor
          backend={supabaseBackend({ client: supabase, siteId: SITE_ID })}
          components={components}
          initialPath={path}
          onPublish={(page) => revalidatePage(page.path)}
          onSignOut={signOut}
        />
      )}
    </AuthGate>
  );
}

function LocalEditor({ initialPath }: { initialPath?: string }) {
  const backend = useMemo(() => localBackend({ storageKey: "cvcms:elite", initialPages: siteContent.pages }), []);
  return <CmsEditor backend={backend} components={components} initialPath={initialPath} />;
}
