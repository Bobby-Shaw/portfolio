import Navbar from "./components/Navbar.jsx"
import Footer from "./components/Footer.jsx"
import PostCard from "./components/PostCard.jsx"
import posts from "./lib/posts.js"
import usePageTitle from "./lib/usePageTitle.js"

export default function BlogPage() {
    usePageTitle("Blog")

    return (
        <>
            <Navbar />
            <main className="px-5 pt-10 pb-24 sm:px-10 sm:pb-32">
                <section className="max-w-6xl mx-auto">
                    <h1 className="heading-serif text-6xl sm:text-7xl">Blog</h1>
                    <p className="mt-5 max-w-2xl">Sharing what I have learned on the way and sharing my experiences with others.</p>
                    {posts.length > 0 ? (
                        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 sm:grid-cols-2 gap-7">
                            {posts.map(post => <PostCard key={post.slug} post={post} />)}
                        </div>
                    ) : (
                        <p className="mt-10">No posts yet, check back soon.</p>
                    )}
                </section>
            </main>
            <Footer />
        </>
    )
}
