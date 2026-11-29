import type { StaticSourceOptions } from "@code-v/cms-next";

/**
 * Contenu d'origine du site, identique à la version codée en dur.
 * Utilisé tant que le CMS n'est pas configuré, et comme point de départ
 * de l'éditeur.
 */
export const siteContent = {
  name: "Élite Couverture 66",
  pages: {
    "/": {
      title: "Accueil",
      content: {
        version: 1,
        blocks: [
          {
            id: "hero",
            type: "HomeHero",
            props: {
              toplineLeft: "Élite Couverture 66",
              toplineRight: "Le soin de l’ouvrage, dans chaque détail.",
              caption: "CASTELNOU — PATRIMOINE DES PYRÉNÉES-ORIENTALES",
              eyebrow: "01 / L’art de la couverture",
              title: "L’exigence du geste.",
              emphasis: "Le respect de l’ouvrage.",
              description:
                "Une approche de la couverture attentive aux matériaux, à l’architecture et à la qualité de réalisation. À Perpignan et dans les Pyrénées-Orientales.",
              link: { href: "/prestations", label: "Découvrir nos prestations" },
              foot: "Couverture · Zinguerie · Entretien",
            },
          },
          {
            id: "approche",
            type: "Approach",
            props: {
              eyebrow: "02 / Une attention à l’existant",
              title: "Un toit protège.",
              emphasis: "Il raconte aussi un lieu.",
              text: "La forme d’une tuile, la ligne d’une rive, le raccord d’une gouttière : une toiture se comprend dans son ensemble et se soigne dans ses détails.\n\nAvant de proposer des travaux, nous échangeons sur votre maison et les désordres observés. Réparation ponctuelle, rénovation ou entretien : l’intervention se définit à partir de l’état de la couverture.",
              link: { href: "/savoir-faire", label: "Notre approche" },
              caption: "Observer. Comprendre. Intervenir avec soin.",
            },
          },
          {
            id: "prestations",
            type: "Services",
            props: { eyebrow: "03 / Les savoir-faire", title: "La toiture,", emphasis: "dans son ensemble." },
          },
          {
            id: "matiere",
            type: "Materials",
            props: {
              eyebrow: "04 / La matière & la maison",
              title: "Ce qui se voit.",
              emphasis: "Ce qui vous protège.",
              text: "Tuiles, bois, isolants, éléments de zinguerie : chaque partie de la toiture joue un rôle. Le choix des matériaux et leur mise en œuvre s’étudient selon votre bâtiment et son environnement.",
              link: { href: "/toiture", label: "Comprendre les travaux de toiture" },
            },
          },
          {
            id: "regards",
            type: "ImageStory",
            props: {
              eyebrow: "05 / Regards sur la toiture",
              title: "Du geste",
              emphasis: "au détail.",
              link: { href: "/pictures", label: "Parcourir la galerie" },
              firstCaption: "01 — La couverture, un ensemble à considérer.",
              secondCaption: "02 — Le soin des évacuations.",
              note: "Sélection des photographies du site. Elles illustrent les travaux de toiture ; les lieux et références des chantiers ne sont pas documentés.",
            },
          },
          {
            id: "territoire",
            type: "Territory",
            props: {
              eyebrow: "06 / Un territoire, des toitures",
              title: "Les Pyrénées-Orientales.",
              emphasis: "Votre maison, ici.",
              text: "De Perpignan au littoral, chaque projet s’inscrit dans un environnement particulier. Indiquez votre commune et les travaux envisagés pour étudier une intervention.",
              link: { href: "/secteur-intervention", label: "Découvrir notre secteur" },
              mark: "66",
            },
          },
          {
            id: "contact",
            type: "ContactChapter",
            props: {
              eyebrow: "07 / Votre projet commence ici",
              title: "Parlons de",
              emphasis: "votre toiture.",
              text: "Une réparation à prévoir, une rénovation à étudier, une question sur l’entretien ? Décrivez-nous votre besoin pour préparer un devis.",
            },
          },
        ],
      },
    },
  },
} satisfies StaticSourceOptions;
