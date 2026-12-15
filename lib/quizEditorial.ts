import { getImageProps } from "next/image";
import { advisors, milestones } from "./homeEditorial";
import { FORMULAS } from "./formulas";

function picture(src: string, portrait = false) {
  const { props } = getImageProps({
    src, alt: "", width: portrait ? 672 : 1080, height: portrait ? 1008 : 1080,
    quality: 90, sizes: portrait ? "320px" : "(min-width: 960px) 430px, 94vw",
  });
  return { src: props.src, srcSet: props.srcSet, sizes: props.sizes };
}

export const editorial = {
  advisors: ["Andries Van Riezen"].map(name => {
    const a = advisors.find(item => item.name === name)!;
    return { name: a.name, portrait: a.portrait, image: picture(a.photo, true) };
  }),
  products: FORMULAS.map(f => ({
    slug: f.slug, name: f.name.toUpperCase(), href: f.href, image: picture(f.image.src),
  })),
  nanoTimeline: [0, 2, 3].map(i => milestones[i].points),
};
