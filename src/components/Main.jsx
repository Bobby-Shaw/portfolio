import ProjectCard from "./ProjectCard.jsx"
import projects from "../projects.json"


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
        </main>
    )
}
