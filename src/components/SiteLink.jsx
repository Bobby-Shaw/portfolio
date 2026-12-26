import { Link } from "react-router-dom"

export default function SiteLink({ link, iconClassName = "", onClick }) {
    const content = (
        <>
            <svg className={`nav-logo ${iconClassName}`} viewBox={link.viewBox} aria-hidden="true">
                <path fillRule="evenodd" d={link.iconPath} />
            </svg>
            <span>{link.name}</span>
        </>
    )

    if (link.to) {
        return <Link to={link.to} className="nav-item" onClick={onClick}>{content}</Link>
    }

    return (
        <a href={link.href} download={link.download} target={link.download ? undefined : "_blank"} className="nav-item" onClick={onClick}>
            {content}
        </a>
    )
}
