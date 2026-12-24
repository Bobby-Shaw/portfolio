import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import links from "../links.json"

export default function Navbar() {
    const [open, setOpen] = useState(false)

    useEffect(() => {
        if (!open) return
        const closeOnEscape = (event) => {
            if (event.key === "Escape") setOpen(false)
        }
        window.addEventListener("keydown", closeOnEscape)
        return () => window.removeEventListener("keydown", closeOnEscape)
    }, [open])

    return (
        <nav className="relative z-10 w-full shrink-0 max-w-6xl mx-auto h-19 px-5 sm:px-10 xl:px-0 flex items-center justify-between font-medium text-base">
            <Link to="/" className="text-lg font-bold" onClick={() => setOpen(false)}>Bobby Shaw</Link>

            <button
                type="button"
                className="sm:hidden p-2 -mr-2 cursor-pointer"
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                aria-controls="nav-links"
                onClick={() => setOpen(!open)}
            >
                <svg className="size-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                    <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
                </svg>
            </button>

            <ul
                id="nav-links"
                className={`${open ? "flex" : "hidden"} list-none flex-col gap-1 absolute top-full inset-x-5 p-2 bg-surface border border-gray-200 rounded-2xl shadow-3xl sm:static sm:flex sm:flex-row sm:gap-4 sm:p-0 sm:border-0 sm:bg-transparent sm:shadow-none`}
            >
                {links.map(link => (
                    <li key={link.name}>
                        <a href={link.href} download={link.download} target={link.download ? undefined : "_blank"} className="nav-item" onClick={() => setOpen(false)}>
                            <svg className="nav-logo" viewBox={link.viewBox} aria-hidden="true">
                                <path fillRule="evenodd" d={link.iconPath} />
                            </svg>
                            <span>{link.name}</span>
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    )
}
