import { Link } from "react-router-dom"

export default function ProjectCard(props) {
    return (
        <Link to={`/project/${props.slug}`}>
            <div className="relative h-full bg-white overflow-hidden border-2 border-gray-200 border-solid rounded-2xl shadow-3xl hover:scale-103 hover:border-accent transition ease-out">
                <div className={`w-full h-44 bg-cover bg-center bg-no-repeat `} style={{ backgroundImage: `url(${props.img})` }}>
                </div>
                <div className="p-2.5 shadow-3xl">
                    <p className="font-bold">{props.name}</p>
                    <p className="text-neutral-500 text-sm">{props.language}</p>
                </div>
            </div>
        </Link>
    )
}