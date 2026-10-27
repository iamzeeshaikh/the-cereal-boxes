import type { ContentPage } from "@/data/catalog";

/** The product gallery: shared by the product page and /merchant-feed.xml. */
export function buildGallery(page: ContentPage) {
  return [
    {
      label: "Main mockup",
      image: page.image,
      alt: page.imageAlt,
    },
    {
      label: "Close-up printing",
      image: "/images/cereal/custom-printed-cereal-boxes.jpg",
      alt: "Close-up cereal box printing reference.",
    },
    {
      label: "Dieline planning",
      image: "/images/cereal/cereal-box-dimensions.jpg",
      alt: "Cereal box dimensions and dieline planning visual.",
    },
    {
      label: "Packaging variations",
      image:
        page.slug === "mini-cereal-boxes" || page.slug === "small-cereal-boxes"
          ? "/images/cereal/mini-cereal-boxes.jpg"
          : page.slug === "blank-cereal-boxes" || page.slug === "plain-cereal-boxes"
            ? "/images/cereal/blank-cereal-boxes.jpg"
            : "/images/cereal/cereal-mylar-bags.jpg",
      alt: "Cereal packaging variation reference.",
    },
  ];
}
