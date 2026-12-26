import { useParams } from "react-router-dom"
import MarkdownIt from "markdown-it"
import Navbar from "./components/Navbar.jsx"
import Footer from "./components/Footer.jsx"
import BackLink from "./components/BackLink.jsx"
import NotFound from "./components/NotFound.jsx"
import posts, { formatDate } from "./lib/posts.js"
import usePageTitle from "./lib/usePageTitle.js"

const markdown = new MarkdownIt({ linkify: true })

export default function PostPage() {
    const { slug } = useParams()
    const post = posts.find(post => post.slug === slug)
    usePageTitle(post?.title)

    if (!post) return <NotFound />

    return (
        <>
            <Navbar />
            <main className="px-5 pt-10 pb-24 sm:px-10 sm:pb-32 flex flex-col gap-12 w-full max-w-3xl mx-auto">
                <BackLink to="/blog">All posts</BackLink>
                <article>
                    <h1 className="heading-serif text-5xl leading-[1.2] sm:text-6xl sm:leading-[1.2] text-balance">{post.title}</h1>
                    <time dateTime={post.date} className="block mt-5 text-sm text-neutral-500">{formatDate(post.date)}</time>
                    <div
                        className="prose prose-neutral max-w-none mt-10 prose-h3:mt-8 prose-h3:mb-2 prose-h3:text-xl prose-h3:font-semibold prose-h3:text-neutral-600 prose-p:leading-7 prose-a:text-accent-strong prose-img:rounded-2xl prose-code:before:content-none prose-code:after:content-none prose-blockquote:font-normal [&_blockquote_p]:before:content-none [&_blockquote_p]:after:content-none"
                        dangerouslySetInnerHTML={{ __html: markdown.render(post.content) }}
                    />
                </article>
            </main>
            <Footer />
        </>
    )
}
