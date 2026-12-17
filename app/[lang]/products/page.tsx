import { setLang, type LangParams } from "@/lib/i18n";
import { PosterGrid } from "@/components/cinematic";
import { CtaBand, JsonLd, PageHero } from "@/components/sections";
import { elyraHref, elyraProducts } from "@/lib/elyra";
import { breadcrumbSchema, metaFor } from "@/lib/seo";

const path = "/products/";
const trail = [{ label: "Our Products" }];

export const generateMetadata = metaFor({
  title: "Our Products",
  description: "The six Elyra products: corporate, B2B and B2C travel portals, DMC software, social media automation and property management.",
  path,
});

export default async function ProductsPage({ params }: LangParams) {
  setLang((await params).lang);
  return (
    <>
      <PageHero
        trail={trail}
        eyebrow="Our Products"
        title="Six products,<br />one Elyra"
        intro="Each product does one job well. Choose the one that fits how you sell, or use several together."
        image="p-solutions"
      />
      <section className="container" style={{ paddingBlock: "var(--section)" }}>
        <PosterGrid items={elyraProducts.map((p) => ({ href: elyraHref(p.slug), title: p.name, text: p.kind, image: p.detail, tag: p.short }))} />
      </section>
      <CtaBand title="Not sure which one fits?" />
      <JsonLd data={breadcrumbSchema(trail, path)} />
    </>
  );
}
