import { Link } from "react-router-dom"
import { formatDate } from "../lib/posts.js"

export default function PostCard({ post }) {
    return (
        <Link to={`/blog/${post.slug}`} className="card">
            <div className="card-body">
                <time dateTime={post.date} className="text-xs font-medium text-neutral-500">{formatDate(post.date)}</time>
                <h2 className="card-title">{post.title}</h2>
                <p className="card-summary">{post.summary}</p>
                <span className="card-link">
                    Read post <span className="card-arrow" aria-hidden="true">→</span>
                </span>
            </div>
        </Link>
    )
}
