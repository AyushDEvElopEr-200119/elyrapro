import { asLocale, setLang } from "@/lib/i18n";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Chev } from "@/components/Brand";
import { ExtraSection, IntegrationReel, ModuleCinema, Personas, StepLine, WhoLine } from "@/components/cinematic";
import { CtaBand, FaqBlock, JsonLd, Lines, PageHero, RelatedCards, footnote } from "@/components/sections";
import { elyraHref, elyraProducts } from "@/lib/elyra";
import { breadcrumbSchema, faqSchema, pageMeta, serviceSchema } from "@/lib/seo";
import { apis } from "@/lib/site";

type Props = { params: Promise<{ slug: string; lang: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return elyraProducts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug, lang } = await params;
  const p = elyraProducts.find((x) => x.slug === slug);
  if (!p) return {};
  return pageMeta({ title: `${p.name}: ${p.kind}`, description: p.content.meta, path: elyraHref(slug) }, asLocale(lang));
}

export default async function ElyraProductPage({ params }: Props) {
  const { slug, lang } = await params;
  setLang(lang);
  const p = elyraProducts.find((x) => x.slug === slug);
  if (!p) notFound();
  const c = p.content;
  const path = elyraHref(slug);
  const trail = [{ label: "Our Products", href: "/products/" }, { label: p.name }];
  const related = c.related.map((r) => elyraProducts.find((x) => x.slug === r)!).map((r) => ({ slug: r.slug, name: r.name, short: r.kind }));

  return (
    <>
      <PageHero trail={trail} eyebrow={c.eyebrow} title={c.h1} intro={c.intro} image={p.image} highlights={c.modules.slice(0, 3)} />

      <WhoLine who={c.who} />

      <ModuleCinema
        title={`What's in ${p.name}`}
        intro="Switch on the modules you need today, and add more as you grow."
        image={p.detail}
        modules={c.modules}
      />

      <Personas groups={c.features} sub={p.personas} />

      {c.extras?.map((x) => <ExtraSection key={x.title} {...x} />)}

      <section className="extranet container">
        <article className="ext-card reveal">
          <div className="ext-copy">
            <span className="tag">Make it yours</span>
            <h2 className="h2"><Lines text="Customization<br />options" /></h2>
            <p>Start from a proven product, then shape it around your brand and the way you work. When you need something truly unique, our custom development team takes over.</p>
            <Link href="/custom-development/" className="link">Custom development <Chev /></Link>
          </div>
          <ul className="ext-tiles">{c.customize.map((x, i) => <li key={x}><small>{String(i + 1).padStart(2, "0")}</small><b>{x}</b></li>)}</ul>
        </article>
      </section>

      {p.booking && <IntegrationReel items={apis.map((a) => ({ href: `/api-integrations/${a.slug}/`, label: a.name }))} />}

      <section className="impl container" id="implementation">
        <div className="split-head">
          <h2 className="h2 reveal">Implementation</h2>
          <p className="reveal">Six stages from first call to go-live, each with a clear owner and checklist.</p>
        </div>
        <StepLine steps={p.setup} />
      </section>

      <RelatedCards items={related} base="/products/" />
      <FaqBlock faq={c.faq} />
      <CtaBand title={`Get a demo of ${p.name}`} preset={p.preset} />
      {footnote}
      <JsonLd data={[
        breadcrumbSchema(trail, path),
        serviceSchema({ name: p.name, description: c.meta, path, type: p.kind }),
        faqSchema(c.faq),
      ]} />
    </>
  );
}
