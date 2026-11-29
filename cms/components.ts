import { registry } from "@code-v/cms-next";
import { Approach, ContactChapter, HomeHero, ImageStory, Materials, Services, Territory } from "./blocks";

/** Blocs modifiables du site : rendu (serveur) et éditeur (client). */
export const components = registry([HomeHero, Approach, Services, Materials, ImageStory, Territory, ContactChapter]);
