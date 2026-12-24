import { Link } from "react-router-dom"

export default function ProjectCard(props) {
    return (
        <Link to={`/project/${props.slug}`} className="group">
            <div className="h-full flex flex-col bg-white overflow-hidden border-2 border-gray-200 border-solid rounded-2xl shadow-3xl hover:scale-103 hover:border-accent transition ease-out">
                <div className="w-full h-44 shrink-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: `url(${props.img})` }}>
                </div>
                <div className="flex-1 flex flex-col gap-3 p-5 shadow-3xl">
                    <h2 className="m-0 text-xl font-bold">{props.name}</h2>
                    <p className="text-sm text-neutral-600">{props.summary}</p>
                    <ul className="list-none flex flex-wrap gap-1.5">
                        {props.techStack.map(tech => (
                            <li key={tech} className="rounded-full px-2.5 py-0.5 text-xs font-medium bg-accent/10 text-accent-strong">{tech}</li>
                        ))}
                    </ul>
                    <span className="mt-auto pt-2 text-sm font-semibold text-accent-strong">
                        View project <span className="inline-block transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
                    </span>
                </div>
            </div>
        </Link>
    )
}
