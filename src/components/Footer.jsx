import { Link } from "react-router-dom"
import links from "../links.json"

export default function Footer() {
    return (
        <footer className="mt-auto border-t border-gray-200">
            <div className="max-w-6xl mx-auto px-5 py-8 sm:px-10 xl:px-0 flex flex-col gap-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <Link to="/" className="text-base font-bold">Bobby Shaw</Link>
                        <p className="text-sm">Computer Science student at the University of Chester</p>
                    </div>
                    <ul className="list-none flex flex-wrap gap-x-2 gap-y-1 -mx-3.5 font-medium text-sm">
                        {links.map(link => (
                            <li key={link.name}>
                                <a href={link.href} download={link.download} target={link.download ? undefined : "_blank"} className="nav-item">
                                    <svg className="nav-logo size-4" viewBox={link.viewBox} aria-hidden="true">
                                        <path fillRule="evenodd" d={link.iconPath} />
                                    </svg>
                                    <span>{link.name}</span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="flex flex-col gap-1 text-neutral-500 sm:flex-row sm:justify-between">
                    <p className="text-xs">© {new Date().getFullYear()} Bobby Shaw</p>
                    <p className="text-xs">Built with React and Tailwind CSS</p>
                </div>
            </div>
        </footer>
    )
}
