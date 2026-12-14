import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getPost, imageUrl } from "../posts";
import styles from "../blog.module.css";
export async function generateMetadata({ params }) {
    const { slug } = await params;
    const post = await getPost(slug).catch(() => null);
    if (!post)
        return { title: "Blog", robots: { index: false } };
    return { title: post.title, description: post.excerpt };
}
function ContentBlock({ block }) {
    switch (block.type) {
        case "heading":
            return <h2>{block.text}</h2>;
        case "quote":
            return <blockquote>{block.text}</blockquote>;
        case "list":
            return <ul>{block.items.map((item, index) => <li key={index}>{item}</li>)}</ul>;
        case "image": {
            const src = imageUrl(block.url);
            if (!src)
                return null;
            return (<figure>
          <Image src={src} alt="" width={1000} height={620} unoptimized/>
          {block.text && <figcaption>{block.text}</figcaption>}
        </figure>);
        }
        default:
            return <p>{block.text}</p>;
    }
}
async function Article({ params }) {
    const { slug } = await params;
    const post = await getPost(slug).catch(() => undefined);
    if (post === undefined)
        return <p className={styles.notice}>This article is temporarily unavailable. Please check back shortly.</p>;
    if (!post)
        notFound();
    const cover = imageUrl(post.image);
    return (<article>
      <header className={styles.articleHeader}>
        <p className={styles.meta}>{[post.category, post.author, post.date, post.readTime].filter(Boolean).join(" · ")}</p>
        <h1>{post.title}</h1>
        {post.excerpt && <p className={styles.summary}>{post.excerpt}</p>}
      </header>
      {cover && <Image src={cover} alt="" width={1100} height={620} unoptimized className={styles.cover}/>}
      <div className={styles.prose}>
        {post.content?.map((block, index) => <ContentBlock key={index} block={block}/>)}
      </div>
    </article>);
}
export default function BlogPostPage({ params }) {
    return (<main className={`${styles.container} ${styles.section} ${styles.article}`}>
      <Link href="/blog" className={styles.read}>← Back to blog</Link>
      <Suspense fallback={<p className={styles.notice}>Loading article…</p>}>
        <Article params={params}/>
      </Suspense>
    </main>);
}
