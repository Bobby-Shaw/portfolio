import { Link } from "react-router-dom"
import ProjectCard from "./ProjectCard.jsx"
import PostCard from "./PostCard.jsx"
import projects from "../projects.json"
import posts from "../lib/posts.js"


export default function Main() {

    return (
        <main className="px-5 py-16 sm:px-10 sm:py-20">
            <section className="max-w-6xl mx-auto">
                <h1 className="heading-serif text-6xl sm:text-7xl">Projects</h1>
                <p className="mt-5 max-w-2xl">
                    A selection of things I have built, from games to web apps.
                    Pick a project to see how it works, what I used to build it and what I learned along the way.
                </p>
                <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 sm:grid-cols-2 gap-7">
                    {projects.map(project => (
                        <ProjectCard
                            key={project.slug}
                            slug={project.slug}
                            name={project.projectName}
                            summary={project.summary}
                            techStack={project.techStack}
                            img={project.imgUrl}
                        />
                    ))}
                </div>
            </section>
            {posts.length > 0 && (
                <section className="max-w-6xl mx-auto mt-20 sm:mt-28">
                    <h1 className="heading-serif text-6xl sm:text-7xl">Blog</h1>
                    <p className="mt-5 max-w-2xl">
                        Sharing what I have learned on the way and sharing my experiences with others.
                    </p>
                    <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 sm:grid-cols-2 gap-7">
                        {posts.slice(0, 3).map(post => <PostCard key={post.slug} post={post} />)}
                    </div>
                    <Link to="/blog" className="btn mt-10">View all posts</Link>
                </section>
            )}
        </main>
    )
}
