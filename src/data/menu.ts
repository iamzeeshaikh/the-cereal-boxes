// Server-side menu builder. The header is a client component, so it must not
// import catalog.ts or locations.ts (that would ship every page's copy in the
// JS bundle). layout.tsx calls buildNavMenus() and passes the small result down.
// Location items are read from locationStates so the menu cannot drift from
// the pages that actually exist.
import { contentPages } from "./catalog";
import { locationStates } from "./locations";

export type MenuLink = { label: string; href: string; image?: string };
export type MenuGroup = { title: string; href?: string; items: MenuLink[] };
export type NavMenus = Record<string, { wide?: boolean; groups: MenuGroup[] }>;

function pageLink(slug: string, label: string): MenuLink {
  const page = contentPages.find((item) => item.slug === slug);
  if (!page) throw new Error(`menu: unknown page slug ${slug}`);
  return { label, href: `/${slug}`, image: page.image };
}

export function buildNavMenus(): NavMenus {
  return {
    "/cereal-boxes": {
      groups: [
        {
          title: "Styles and uses",
          items: [
            pageLink("cereal-boxes", "All Cereal Boxes"),
            pageLink("custom-breakfast-cereal-boxes", "Breakfast Cereal Boxes"),
            pageLink("standard-cereal-packaging", "Standard Bag-in-Box"),
            pageLink("cardboard-cereal-box", "Cardboard Cereal Box"),
            pageLink("empty-cereal-boxes", "Empty Cereal Boxes"),
            pageLink("wholesale-cereal-boxes", "Wholesale Cereal Boxes"),
            pageLink("industries-uses", "Uses Beyond Breakfast"),
          ],
        },
        {
          title: "Print and board",
          items: [
            pageLink("customization-printing-options", "Printing Options"),
            pageLink("materials-finishes", "Materials and Finishes"),
          ],
        },
      ],
    },
    "/mini-cereal-boxes": {
      groups: [
        {
          title: "Sizes and formats",
          items: [
            pageLink("mini-cereal-boxes", "Mini Cereal Boxes"),
            pageLink("small-cereal-boxes", "Small Cereal Boxes"),
            pageLink("12-oz-cereal-box", "12 oz Cereal Box"),
            pageLink("gable-cereal-box", "Gable Cereal Box"),
            pageLink("cereal-box-dimensions", "Cereal Box Dimensions"),
          ],
        },
      ],
    },
    "/limited-edition-cereal-boxes": {
      wide: true,
      groups: [
        {
          title: "Themes and occasions",
          items: [
            pageLink("limited-edition-cereal-boxes", "Limited Edition"),
            pageLink("halloween-cereal-boxes", "Halloween Cereal Boxes"),
            pageLink("personalized-cereal-boxes", "Personalized Boxes"),
            pageLink("funny-cereal-boxes", "Funny Cereal Boxes"),
            pageLink("70s-cereal-boxes", "70s Retro Boxes"),
            pageLink("80s-cereal-boxes", "80s Retro Boxes"),
            pageLink("90s-cereal-boxes", "90s Retro Boxes"),
            pageLink("eclipse-cereal-boxes", "Eclipse and Space Boxes"),
          ],
        },
        {
          title: "Colors",
          items: [
            pageLink("custom-colorful-cereal-boxes", "Colorful Cereal Boxes"),
            pageLink("red-cereal-boxes", "Red Cereal Boxes"),
            pageLink("black-cereal-boxes", "Black Cereal Boxes"),
            pageLink("blue-cereal-boxes", "Blue Cereal Boxes"),
            pageLink("green-cereal-box", "Green Cereal Box"),
            pageLink("brown-cereal-boxes", "Brown Cereal Boxes"),
          ],
        },
      ],
    },
    "/locations": {
      wide: true,
      groups: locationStates.map((state) => ({
        title: state.name,
        href: `/locations/${state.slug}`,
        items: state.cities.map((city) => ({
          label: city.name,
          href: `/locations/${state.slug}/${city.slug}`,
        })),
      })),
    },
  };
}
