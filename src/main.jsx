import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom"
import ScrollToTop from "./components/ScrollToTop.jsx";
import App from "./App.jsx"
import ProjectPage from "./ProjectPage.jsx";
import BlogPage from "./BlogPage.jsx";
import PostPage from "./PostPage.jsx";
import NotFound from "./components/NotFound.jsx";
import "./index.css"

const root = createRoot(document.getElementById("root"))
root.render(
    <BrowserRouter>
        <ScrollToTop />
        <Routes>
            <Route path="/" element={ <App/> } />
            <Route path="/project/:slug" element={ <ProjectPage /> } />
            <Route path="/blog" element={ <BlogPage /> } />
            <Route path="/blog/:slug" element={ <PostPage /> } />
            <Route path="*" element={ <NotFound /> } />
        </Routes>
    </BrowserRouter>
)