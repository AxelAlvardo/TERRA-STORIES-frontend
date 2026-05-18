import CTASection from "./components/CTAsection"
import Features from "./components/Features"
import Hero from "./components/Hero"
import HowItWorks from "./components/HowItworks"

export const LandingPage = () => {
    return (
        <main className="min-h-screen bg-white w-full overflow-x-hidden antialiased">
            <Hero/>
            <Features/>
            <HowItWorks/>
            <CTASection/>
        </main>
    )
}