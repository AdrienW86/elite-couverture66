import Link from "next/link";
import { defineBlock, defineComponent } from "@code-v/cms-next";
import Form from "@/components/Form/Form";
import { services } from "@/lib/site";
import { CmsImage, Eyebrow, Heading, headingFields, Paragraphs, TextLink } from "./parts";

const CASTELNOU = "/castelnou.jpg";

export const HomeHero = defineComponent(
  defineBlock({
    type: "HomeHero",
    label: "Bandeau d'accueil",
    category: "Accueil",
    fields: {
      toplineLeft: { type: "text", label: "Bandeau haut, gauche", maxLength: 60 },
      toplineRight: { type: "text", label: "Bandeau haut, droite", maxLength: 80 },
      image: { type: "image", label: "Photo" },
      caption: { type: "text", label: "Légende de la photo", maxLength: 80 },
      ...headingFields,
      description: { type: "text", label: "Texte", multiline: true, maxLength: 400 },
      link: { type: "link", label: "Lien" },
      foot: { type: "text", label: "Bas du bandeau", maxLength: 80 },
    },
  }),
  ({ toplineLeft, toplineRight, image, caption, eyebrow, title, emphasis, description, link, foot }) => {
    // Le crédit de la photo de Castelnou (licence CC BY-SA) reste affiché avec elle.
    const heritage = !image?.url || image.url === CASTELNOU;
    return (
      <section className="home-hero">
        <div className="hero-topline">
          <span>{toplineLeft}</span>
          <span>{toplineRight}</span>
        </div>
        <div className="hero-photo">
          <CmsImage
            image={image}
            fallback={{ src: CASTELNOU, alt: "Toitures de terre cuite et maisons en pierre du village de Castelnou" }}
            fill
            sizes="100vw"
            preload
            style={{ objectFit: "cover" }}
          />
          {caption && <span className="photo-caption">{caption}</span>}
        </div>
        <div className="hero-copy">
          <Eyebrow text={eyebrow} />
          <Heading as="h1" title={title} emphasis={emphasis} />
          <div className="hero-description">
            {description && <p>{description}</p>}
            <TextLink link={link} hiddenArrow />
          </div>
        </div>
        <div className="hero-foot">
          <span>{foot}</span>
          <a href="#approche">Poursuivre la visite ↓</a>
        </div>
        {heritage && (
          <p className="heritage-credit">
            Photographie d’ambiance : Castelnou, BlueBreezeWiki /{" "}
            <a href="https://commons.wikimedia.org/wiki/File:130607_Castelnou-01.jpg" target="_blank" rel="noopener noreferrer">
              Wikimedia Commons
            </a>
            ,{" "}
            <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener noreferrer">
              CC BY-SA 3.0
            </a>
            . Cadrage d’affichage adapté. Aucun chantier de l’entreprise n’est représenté sur cette vue.
          </p>
        )}
      </section>
    );
  },
);

export const Approach = defineComponent(
  defineBlock({
    type: "Approach",
    label: "Texte et photo",
    category: "Sections",
    fields: {
      ...headingFields,
      text: { type: "text", label: "Texte (une ligne vide entre deux paragraphes)", multiline: true, maxLength: 1500 },
      link: { type: "link", label: "Lien" },
      image: { type: "image", label: "Photo" },
      caption: { type: "text", label: "Légende de la photo", maxLength: 100 },
    },
  }),
  ({ eyebrow, title, emphasis, text, link, image, caption }) => (
    <section id="approche" className="chapter approach">
      <div>
        <Eyebrow text={eyebrow} />
        <Heading title={title} emphasis={emphasis} />
        <Paragraphs text={text} />
        <TextLink link={link} />
      </div>
      <figure className="approach-image">
        <CmsImage
          image={image}
          fallback={{ src: "/image2.avif", alt: "Le geste de pose sur une couverture en tuiles" }}
          width={image?.width ?? 850}
          height={image?.height ?? 1050}
          sizes="(max-width: 760px) 100vw, 45vw"
        />
        {caption && <figcaption>{caption}</figcaption>}
      </figure>
    </section>
  ),
);

export const Services = defineComponent(
  defineBlock({
    type: "Services",
    label: "Liste des prestations",
    category: "Sections",
    fields: { ...headingFields },
  }),
  ({ eyebrow, title, emphasis }) => (
    <section id="prestations" className="chapter services-section">
      <div className="section-heading">
        <Eyebrow text={eyebrow} />
        <Heading title={title} emphasis={emphasis} />
      </div>
      <div className="service-list">
        {services.map((service, index) => (
          <Link key={service.href} href={service.href}>
            <span className="service-number">0{index + 1}</span>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <span className="service-arrow" aria-hidden="true">
              ↗
            </span>
          </Link>
        ))}
      </div>
    </section>
  ),
);

export const Materials = defineComponent(
  defineBlock({
    type: "Materials",
    label: "Texte sur photo pleine largeur",
    category: "Sections",
    fields: {
      image: { type: "image", label: "Photo de fond" },
      ...headingFields,
      text: { type: "text", label: "Texte", multiline: true, maxLength: 800 },
      link: { type: "link", label: "Lien" },
    },
  }),
  ({ image, eyebrow, title, emphasis, text, link }) => (
    <section className="materials">
      <CmsImage
        image={image}
        fallback={{ src: "/image7.avif", alt: "Structure en bois et isolation sous toiture" }}
        fill
        sizes="100vw"
        style={{ objectFit: "cover" }}
      />
      <div>
        <Eyebrow text={eyebrow} />
        <Heading title={title} emphasis={emphasis} />
        <Paragraphs text={text} />
        <TextLink link={link} />
      </div>
    </section>
  ),
);

export const ImageStory = defineComponent(
  defineBlock({
    type: "ImageStory",
    label: "Deux photos",
    category: "Sections",
    fields: {
      ...headingFields,
      link: { type: "link", label: "Lien" },
      first: { type: "image", label: "Grande photo" },
      firstCaption: { type: "text", label: "Légende de la grande photo", maxLength: 100 },
      second: { type: "image", label: "Petite photo" },
      secondCaption: { type: "text", label: "Légende de la petite photo", maxLength: 100 },
      note: { type: "text", label: "Note sous les photos", multiline: true, maxLength: 400 },
    },
  }),
  ({ eyebrow, title, emphasis, link, first, firstCaption, second, secondCaption, note }) => (
    <section className="chapter image-story">
      <div className="section-heading">
        <Eyebrow text={eyebrow} />
        <Heading title={title} emphasis={emphasis} />
        <TextLink link={link} />
      </div>
      <div className="image-pair">
        <figure>
          <CmsImage
            image={first}
            fallback={{ src: "/image13.avif", alt: "Travail de couverture sur un toit en tuiles" }}
            width={first?.width ?? 900}
            height={first?.height ?? 650}
            sizes="(max-width: 760px) 100vw, 55vw"
          />
          {firstCaption && <figcaption>{firstCaption}</figcaption>}
        </figure>
        <figure>
          <CmsImage
            image={second}
            fallback={{ src: "/image5.avif", alt: "Entretien d’une gouttière au bord de la toiture" }}
            width={second?.width ?? 600}
            height={second?.height ?? 750}
            sizes="(max-width: 760px) 100vw, 35vw"
          />
          {secondCaption && <figcaption>{secondCaption}</figcaption>}
        </figure>
      </div>
      {note && <p className="image-note">{note}</p>}
    </section>
  ),
);

export const Territory = defineComponent(
  defineBlock({
    type: "Territory",
    label: "Secteur d'intervention",
    category: "Sections",
    fields: {
      ...headingFields,
      text: { type: "text", label: "Texte", multiline: true, maxLength: 600 },
      link: { type: "link", label: "Lien" },
      mark: { type: "text", label: "Grand chiffre décoratif", maxLength: 4 },
    },
  }),
  ({ eyebrow, title, emphasis, text, link, mark }) => (
    <section className="chapter territory">
      <Eyebrow text={eyebrow} />
      <div>
        <Heading title={title} emphasis={emphasis} />
        <Paragraphs text={text} />
        <TextLink link={link} />
      </div>
      {mark && (
        <span className="territory-mark" aria-hidden="true">
          {mark}
        </span>
      )}
    </section>
  ),
);

export const ContactChapter = defineComponent(
  defineBlock({
    type: "ContactChapter",
    label: "Formulaire de contact",
    category: "Sections",
    fields: {
      ...headingFields,
      text: { type: "text", label: "Texte", multiline: true, maxLength: 600 },
    },
  }),
  ({ eyebrow, title, emphasis, text }) => (
    <section className="chapter contact-chapter">
      <div>
        <Eyebrow text={eyebrow} />
        <Heading title={title} emphasis={emphasis} />
        <Paragraphs text={text} />
      </div>
      <Form />
    </section>
  ),
);
