import Image, { type ImageProps } from "next/image";
import Link from "next/link";
import type { ImageValue, LinkValue } from "@code-v/cms-core";

/** Champs communs : surtitre, titre sur deux lignes (la seconde en italique). */
export const headingFields = {
  eyebrow: { type: "text", label: "Surtitre", maxLength: 80 },
  title: { type: "text", label: "Titre", required: true, maxLength: 80 },
  emphasis: { type: "text", label: "Titre, seconde ligne (italique)", maxLength: 80 },
} as const;

export function Eyebrow({ text }: { text?: string }) {
  return text ? <span className="eyebrow">{text}</span> : null;
}

/** Titre de section : « Ligne 1 <br/> <em>ligne 2</em> ». */
export function Heading({ as: Tag = "h2", title, emphasis }: { as?: "h1" | "h2"; title?: string; emphasis?: string }) {
  return (
    <Tag>
      {title}
      {emphasis && (
        <>
          <br />
          <em>{emphasis}</em>
        </>
      )}
    </Tag>
  );
}

/** Paragraphes séparés par une ligne vide. */
export function Paragraphs({ text }: { text?: string }) {
  if (!text) return null;
  return (
    <>
      {text
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean)
        .map((p, i) => (
          <p key={i}>{p}</p>
        ))}
    </>
  );
}

/** Lien texte « ↗ » du site : interne avec next/link, externe sinon. */
export function TextLink({ link, hiddenArrow = false }: { link?: LinkValue; hiddenArrow?: boolean }) {
  if (!link?.href || !link.label) return null;
  const content = hiddenArrow ? (
    <>
      {link.label} <span aria-hidden="true">↗</span>
    </>
  ) : (
    `${link.label} ↗`
  );
  if (link.href.startsWith("/") && !link.newTab) {
    return (
      <Link className="text-link" href={link.href}>
        {content}
      </Link>
    );
  }
  return (
    <a className="text-link" href={link.href} target={link.newTab ? "_blank" : undefined} rel={link.newTab ? "noopener noreferrer" : undefined}>
      {content}
    </a>
  );
}

type CmsImageProps = Omit<ImageProps, "src" | "alt"> & { image?: ImageValue; fallback: { src: string; alt: string } };

/**
 * Image choisie dans le CMS (médiathèque Supabase ou fichier du site),
 * avec l'image d'origine du site si aucune n'est choisie.
 */
export function CmsImage({ image, fallback, ...props }: CmsImageProps) {
  const src = image?.url || fallback.src;
  const alt = image?.url ? (image.alt ?? "") : fallback.alt;
  return <Image src={src} alt={alt} unoptimized={src.startsWith("data:")} {...props} />;
}
