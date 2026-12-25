import { StudioFooter, StudioNav } from "@/components/studio/studio-frame"
import styles from "@/components/blog/blog-detail.module.css"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, ArrowUpRight, Clock, Calendar } from "lucide-react"
import Image from "next/image"
import { getAllBlogPosts, getBlogPost } from "@/lib/blog"
import { BLOG_ANSWERS } from "@/lib/blog-answers"
import { getBlogCover } from "@/lib/blog-covers"
import { renderMarkdown } from "@/lib/markdown"

type Props = { params: Promise<{ slug: string }> }

const absoluteUrl = (path: string) => (path.startsWith("http") ? path : `https://waenweb.com${path}`)

export async function generateStaticParams() {
  return getAllBlogPosts().map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = getBlogPost(slug)
  if (!post) return {}
  const image = absoluteUrl(getBlogCover(post))
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `https://waenweb.com/blog/${slug}` },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large", "max-video-preview": -1 } },
    openGraph: {
      title: post.title,
      description: post.description,
      url: `https://waenweb.com/blog/${slug}`,
      type: "article",
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      images: [{ url: image, alt: post.title }],
    },
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = getBlogPost(slug)
  if (!post) notFound()


  const allPosts = getAllBlogPosts()
  const currentIndex = allPosts.findIndex((p) => p.slug === slug)
  const prev = allPosts[currentIndex + 1] ?? null
  const next = allPosts[currentIndex - 1] ?? null

  const htmlContent = renderMarkdown(post.content)
  const image = getBlogCover(post)
  const short = BLOG_ANSWERS[slug]

  const article = {
    "@type": "BlogPosting",
    ...(short && { abstract: short.answer }),
    headline: post.title,
    description: post.description,
    image: absoluteUrl(image),
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    inLanguage: "th-TH",
    mainEntityOfPage: { "@type": "WebPage", "@id": `https://waenweb.com/blog/${slug}` },
    author: { "@type": "Organization", "@id": "https://waenweb.com/#organization", name: "WAENWEB", url: "https://waenweb.com/" },
    publisher: {
      "@type": "Organization",
      name: "WAENWEB",
      url: "https://waenweb.com",
      logo: { "@type": "ImageObject", url: "https://waenweb.com/waenweb-logo-r1.svg" },
    },
    url: `https://waenweb.com/blog/${slug}`,
  }
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      article,
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "หน้าแรก", item: "https://waenweb.com/" },
          { "@type": "ListItem", position: 2, name: "บทความ", item: "https://waenweb.com/blog" },
          { "@type": "ListItem", position: 3, name: post.title, item: `https://waenweb.com/blog/${slug}` },
        ],
      },
    ],
  }

  const headings: { id: string; title: string }[] = []
  const content = htmlContent.replace(/<h2>(.*?)<\/h2>/g, (_, title: string) => {
    const id = `section-${headings.length + 1}`
    headings.push({ id, title: title.replace(/<[^>]*>/g, "") })
    return `<h2 id="${id}">${title}</h2>`
  })
  return <div className={styles.page}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    <StudioNav here="บทความ" active="articles" />
    <main id="blog-main" className={styles.main}>
      <nav className={styles.breadcrumb} aria-label="เส้นทางนำทาง"><Link href="/blog"><ArrowLeft size={15} aria-hidden="true" /> บทความทั้งหมด</Link><span>{post.category}</span></nav>
      <header className={styles.hero}>
        <p className={styles.eyebrow}>WAENWEB JOURNAL / {post.category}</p>
        <h1>{post.title}</h1><p className={styles.description}>{post.description}</p>
        <div className={styles.meta}><span><Calendar size={15} aria-hidden="true" />{new Date(post.date).toLocaleDateString("th-TH", { year: "numeric", month: "long", day: "numeric" })}</span><span><Clock size={15} aria-hidden="true" />อ่าน {post.readTime}</span><span>โดย WAENWEB Studio</span></div>
        <div className={styles.cover}><Image src={image} alt={post.title} fill priority sizes="(max-width: 768px) 100vw, 1100px" /></div>
      </header>
      <div className={styles.reading}>
        <aside className={styles.sidebar}><nav aria-label="สารบัญบทความ"><p className={styles.eyebrow}>ในบทความนี้</p>{headings.map(h=><a href={`#${h.id}`} key={h.id}>{h.title}</a>)}</nav><Link className={styles.discuss} href="/#contact">มีโปรเจกต์ในใจ?<br /><strong>คุยกับเรา <ArrowUpRight size={16} aria-hidden="true" /></strong></Link></aside>
        <div>
          {short && <section className={styles.short} aria-labelledby="short-answer"><h2 id="short-answer">ตอบสั้น ๆ</h2><p>{short.answer}</p></section>}
          <article className={styles.prose} dangerouslySetInnerHTML={{ __html: content }} />
          {short && <nav className={styles.next} aria-label="บริการที่เกี่ยวข้อง"><p>ให้เราช่วยทำให้</p>{short.links.map((link) => <Link href={link.href} key={link.href}>{link.label} <ArrowUpRight size={17} aria-hidden="true" /></Link>)}</nav>}
        </div>
      </div>
      <nav className={styles.related} aria-label="อ่านบทความต่อ">{[prev, next].filter(p=>p !== null).map(p=><Link href={`/blog/${p.slug}`} key={p.slug}><span>อ่านต่อ / {p.category}</span><strong className={styles.relatedTitle}>{p.title}</strong><ArrowUpRight size={22} aria-hidden="true" /></Link>)}</nav>
      <section className={styles.cta}><div><p className={styles.eyebrow}>FROM IDEAS TO YOUR WEBSITE</p><h2>เปลี่ยนไอเดีย<br />ให้เป็นเว็บไซต์ของคุณ.</h2><p>คุยเรื่องเป้าหมายและวางแผนเว็บไซต์ไปด้วยกัน</p></div><Link href="/#contact">เริ่มโปรเจกต์กัน <ArrowUpRight size={20} aria-hidden="true" /></Link></section>
    </main><StudioFooter />
  </div>
}
