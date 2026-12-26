import { Link } from "react-router-dom"

export default function ProjectCard(props) {
    return (
        <Link to={`/project/${props.slug}`} className="card">
            <div className="w-full h-44 shrink-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: `url(${props.img})` }}>
            </div>
            <div className="card-body shadow-3xl">
                <h2 className="card-title">{props.name}</h2>
                <p className="card-summary">{props.summary}</p>
                <ul className="list-none flex flex-wrap gap-1.5">
                    {props.techStack.map(tech => (
                        <li key={tech} className="rounded-full px-2.5 py-0.5 text-xs font-medium bg-accent/10 text-accent-strong">{tech}</li>
                    ))}
                </ul>
                <span className="card-link">
                    View project <span className="card-arrow" aria-hidden="true">→</span>
                </span>
            </div>
        </Link>
    )
}
