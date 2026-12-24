import { Link } from "react-router-dom"

export default function NotFound() {
    return (
        <div className="min-h-dvh px-6 flex flex-col items-center justify-center text-center">
            <h1>Page Not Found</h1>
            <p className="text-lg">Click <Link to="/" className="underline text-accent-strong">here</Link> to go back</p>
        </div>
    )
}