import { Link } from "react-router-dom"

export default function BackLink({ to, children }) {
    return (
        <Link to={to}>
            <div className="cursor-pointer flex flex-row items-center border-b border-b-transparent transition-colors duration-150 ease-in-out hover:border-b-accent w-fit">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1" stroke="currentColor" className="size-6 text-accent">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 15.75 3 12m0 0 3.75-3.75M3 12h10" />
                </svg>
                <span>{children}</span>
           </div>
        </Link>
    )
}
