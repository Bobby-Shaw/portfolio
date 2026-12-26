import { useEffect } from "react"

const defaultTitle = "Bobby Shaw | Portfolio"

export default function usePageTitle(title) {
    useEffect(() => {
        document.title = title ? `${title} | Bobby Shaw` : defaultTitle
        return () => { document.title = defaultTitle }
    }, [title])
}
