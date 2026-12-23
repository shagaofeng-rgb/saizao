import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { publishedArticles } from "@/lib/published-content";

export const revalidate = 60;
export async function generateMetadata(): Promise<Metadata> {
  const items = await publishedArticles();
  return {
    title: "News & Insights",
    description: "Published updates and fragrance insight from Sai Zhao Fragrance.",
    alternates: { canonical: "/news" },
    robots: items.length ? undefined : { index: false, follow: true },
  };
}

export default async function News() {
  const items = await publishedArticles();
  return <>
    <SiteHeader />
    <main id="main-content" className="news-index-page">
      <header className="news-index-header">
        <h1>News from Sai Zhao</h1>
        <p>Exhibitions, company updates and notes from our fragrance team.</p>
      </header>
      <section className="news-index-list" aria-label="Published news">
        <article className="news-index-card"><a className="news-index-image" href="/industry-news/sandalwood-after-fruit.html"><img src="/industry-news/sandalwood-after-fruit.webp" alt="White blotters and two amber fragrance sample bottles beside a sliced peach and pale sandalwood pieces on a studio table" width="1672" height="941" style={{display:"block",width:"100%",height:"auto",maxWidth:"720px"}} /></a><div className="news-index-copy"><p className="news-index-category"><time dateTime="2026-12-23">23 December 2026</time></p><h2><a href="/industry-news/sandalwood-after-fruit.html">What should remain when the peach fades?</a></h2><p className="news-index-summary">A sweet dry-down can earn a high score even when nobody on the panel can pick out the wood the buyer asked for.</p></div></article>
<article className="news-index-card"><a className="news-index-image" href="/industry-news/white-musk-fabric-reference.html"><img src="/industry-news/white-musk-fabric-reference.webp" alt="A brushed aluminium fragrance sample bottle with a plain screw cap and two paper scent strips on folded white linen in warm window light" width="1672" height="941" style={{display:"block",width:"100%",height:"auto",maxWidth:"720px"}} /></a><div className="news-index-copy"><p className="news-index-category"><time dateTime="2026-12-22">22 December 2026</time></p><h2><a href="/industry-news/white-musk-fabric-reference.html">White linen on a musk brief can mean two different things</a></h2><p className="news-index-summary">Lay a freshly pressed shirt beside a soft, worn one. Both are white linen. They give a fragrance evaluator quite different ideas about texture.</p></div></article>
<article className="news-index-card"><a className="news-index-image" href="/industry-news/orange-sandalwood-comparison.html"><img src="/industry-news/orange-sandalwood-comparison.webp" alt="Two curls of orange peel, pale sandalwood chips and a pair of clear sample vials on a perfumer’s workbench" width="1672" height="941" style={{display:"block",width:"100%",height:"auto",maxWidth:"720px"}} /></a><div className="news-index-copy"><p className="news-index-category"><time dateTime="2026-12-21">21 December 2026</time></p><h2><a href="/industry-news/orange-sandalwood-comparison.html">Sweet orange or bitter orange over sandalwood?</a></h2><p className="news-index-summary">Two people can agree on a warm orange perfume and still expect quite different things from the peel.</p></div></article>
<article className="news-index-card"><a className="news-index-image" href="/industry-news/sandalwood-roll-on-reference.html"><img src="/industry-news/sandalwood-roll-on-reference.webp" alt="Glass roll-on bottle tipped beside an upright perfume spray and sandalwood chips" width="1672" height="941" style={{display:"block",width:"100%",height:"auto",maxWidth:"720px"}} /></a><div className="news-index-copy"><p className="news-index-category"><time dateTime="2026-12-20">20 December 2026</time></p><h2><a href="/industry-news/sandalwood-roll-on-reference.html">The roll-on belongs in the sandalwood brief</a></h2><p className="news-index-summary">A client brings a nearly empty bottle to a sampling meeting and rolls a little perfume onto her wrist. The lab has prepared three sprays.</p></div></article>
<article className="news-index-card"><a className="news-index-image" href="/industry-news/musk-sample-panel-language.html"><img src="/industry-news/musk-sample-panel-language.webp" alt="Perfume blotters beside pale wood shavings, ginger and white flowers" width="1672" height="941" style={{display:"block",width:"100%",height:"auto",maxWidth:"720px"}} /></a><div className="news-index-copy"><p className="news-index-category"><time dateTime="2026-12-19">19 December 2026</time></p><h2><a href="/industry-news/musk-sample-panel-language.html">When two people ask for musk, do they mean the same thing?</a></h2><p className="news-index-summary">One evaluator wants the warmth of a scarf. Another wants the quiet scent that stays close to skin. Both have put a tick beside musk.</p></div></article>
<article className="news-index-card"><a className="news-index-image" href="/industry-news/mist-counter-scent-recall.html"><img src="/industry-news/mist-counter-scent-recall.webp" alt="A plain amber mist bottle with a curl of orange peel, a rose petal and a piece of pale wood on an ochre counter" width="1672" height="941" style={{display:"block",width:"100%",height:"auto",maxWidth:"720px"}} /></a><div className="news-index-copy"><p className="news-index-category"><time dateTime="2026-12-17">17 December 2026</time></p><h2><a href="/industry-news/mist-counter-scent-recall.html">The words a shopper takes away from a fragrance pop-up</a></h2><p className="news-index-summary">A shopper might remember orange blossom at the counter and ask for the warm, soft mist the next day. Would the sales team find the same bottle?</p></div></article>
<article className="news-index-card"><a className="news-index-image" href="/industry-news/sandalwood-in-a-winter-floral.html"><img src="/industry-news/sandalwood-in-a-winter-floral.webp" alt="Tuberose flowers beside pale sandalwood chips, a cedar offcut and a fragrance blotter" width="1672" height="941" style={{display:"block",width:"100%",height:"auto",maxWidth:"720px"}} /></a><div className="news-index-copy"><p className="news-index-category"><time dateTime="2026-12-16">16 December 2026</time></p><h2><a href="/industry-news/sandalwood-in-a-winter-floral.html">The wood beneath a winter tuberose</a></h2><p className="news-index-summary">Tuberose can be the first thing a shopper names and still leave a perfumer with most of the work undecided. A soft, rounded finish and a dry cedar edge tell quite different stories about the same flower.</p></div></article>
<article className="news-index-card"><a className="news-index-image" href="/industry-news/sandalwood-floral-contrast.html"><img src="/industry-news/sandalwood-floral-contrast.webp" alt="Clear fragrance bottle with sandalwood shavings and white petals on cream linen" width="1672" height="941" style={{display:"block",width:"100%",height:"auto",maxWidth:"720px"}} /></a><div className="news-index-copy"><p className="news-index-category"><time dateTime="2026-12-15">15 December 2026</time></p><h2><a href="/industry-news/sandalwood-floral-contrast.html">When does a sandalwood base blur a floral signature?</a></h2><p className="news-index-summary">Compare the floral identities after the opening has faded. A base can make two perfumes feel related while making it difficult for shoppers to tell them apart.</p></div></article>
<article className="news-index-card"><a className="news-index-image" href="/industry-news/retail-sandalwood-tester-strip.html"><img src="/industry-news/retail-sandalwood-tester-strip.webp" alt="A wooden-capped perfume tester and scent strips on a small boutique counter" width="1672" height="941" style={{display:"block",width:"100%",height:"auto",maxWidth:"720px"}} /></a><div className="news-index-copy"><p className="news-index-category"><time dateTime="2026-12-14">14 December 2026</time></p><h2><a href="/industry-news/retail-sandalwood-tester-strip.html">Can a shopper find the sandalwood they tried an hour ago?</a></h2><p className="news-index-summary">Put a short, searchable reference on the strip before it leaves the counter. A shopper who prefers the scent after an hour needs a way to find the exact bottle again.</p></div></article>
<article className="news-index-card"><a className="news-index-image" href="/industry-news/fragrance-panel-averages.html"><img src="/industry-news/fragrance-panel-averages.webp" alt="Orange blossom, citrus peel and scent strips beside two amber vials" width="1672" height="941" style={{display:"block",width:"100%",height:"auto",maxWidth:"720px"}} /></a><div className="news-index-copy"><p className="news-index-category"><time dateTime="2026-12-13">13 December 2026</time></p><h2><a href="/industry-news/fragrance-panel-averages.html">A perfume with two very different audiences can still score seven</a></h2><p className="news-index-summary">Two perfume samples can finish with identical scores for opposite reasons. Ask for the individual votes before choosing one to develop.</p></div></article>
{items.length ? items.map((item) => <article className="news-index-card" key={item.id}>
          {item.cover_url && <Link className="news-index-image" href={`/news/${item.slug}`} aria-label={`Read ${item.title}`}><Image src={item.cover_url} alt={item.cover_alt || item.title} width={1200} height={900} sizes="(max-width: 780px) 100vw, 50vw" /></Link>}
          <div className="news-index-copy">
            <p className="news-index-category">{item.content_categories?.name ?? item.article_type ?? "News"}</p>
            <h2><Link href={`/news/${item.slug}`}>{item.title}</Link></h2>
            {item.excerpt && <p className="news-index-summary">{item.excerpt}</p>}
            <Link className="news-index-read" href={`/news/${item.slug}`}>Read article</Link>
          </div>
        </article>) : <p className="news-index-empty">No news has been published yet.</p>}
      </section>
    </main>
    <SiteFooter />
  </>;
}
