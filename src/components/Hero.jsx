import Navbar from "./Navbar.jsx"

export default function Hero() {
    return (
        <header className="hero min-h-svh flex flex-col">
            <Navbar />
            <div className="flex-1 flex flex-col items-center justify-center px-5 pt-7.5 pb-20 sm:px-10 sm:pb-24">
                <img className="size-48 rounded-full shadow-[0_8px_30px_rgba(0,0,0,0.35)] object-cover object-[center_25%]" src="/profile-pic.jpg" alt="profile picture of bobby shaw" />
                <h1 className="text-5xl sm:text-6xl mt-5 text-center">Bobby Shaw</h1>
                <p className="tagline mt-3 max-w-2xl text-3xl sm:text-4xl leading-tight text-center text-balance text-accent-strong">
                    Looking to build a better future for everyone through technology
                </p>
                <p className="bio mt-8">
                    Check out some of the things I have built throughout my coding journey.
                    I started to get a taste of coding in secondary school where I would
                    learn the basics of Python scripting. I eventually moved on to teaching
                    myself web development as well as enrolling at the University of Chester
                    as a Computer Science student.
                </p>
            </div>
        </header>
    )
}
