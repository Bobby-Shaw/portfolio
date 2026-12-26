const files = import.meta.glob("../posts/*.md", { query: "?raw", import: "default", eager: true })

function parsePost(path, raw) {
    const [frontmatter, details = ""] = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/) ?? [""]
    const post = {
        slug: path.split("/").pop().replace(/\.md$/, ""),
        content: raw.slice(frontmatter.length),
    }

    for (const line of details.split(/\r?\n/)) {
        const colon = line.indexOf(":")
        if (colon > 0) post[line.slice(0, colon).trim()] = line.slice(colon + 1).trim()
    }

    return post
}

const posts = Object.entries(files)
    .map(([path, raw]) => parsePost(path, raw))
    .sort((a, b) => b.date.localeCompare(a.date))

export default posts

export function formatDate(date) {
    return new Date(date).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC",
    })
}
