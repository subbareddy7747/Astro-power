import Link from "next/link";
import { SignInButton, SignedIn, SignedOut, UserButton } from "@clerk/nextjs";

export default function Home() {
    return (
        <main className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100">
            <div className="mx-auto max-w-5xl px-6 py-10">
                <nav className="flex items-center justify-between">
                    <h1 className="text-xl font-bold text-gray-900">AstroGuide AI</h1>

                    <SignedOut>
                        <SignInButton mode="modal">
                            <button className="rounded-lg bg-indigo-600 px-5 py-2 text-white hover:bg-indigo-700">
                                Sign In
                            </button>
                        </SignInButton>
                    </SignedOut>

                    <SignedIn>
                        <div className="flex items-center gap-3">
                            <Link
                                className="rounded-lg bg-indigo-600 px-5 py-2 text-white hover:bg-indigo-700"
                                href="/product"
                            >
                                Go to App
                            </Link>
                            <UserButton showName />
                        </div>
                    </SignedIn>
                </nav>

                <section className="py-16 text-center">
                    <h2 className="text-5xl font-extrabold text-gray-900">
                        Your Weekly Astrology Report
                    </h2>
                    <p className="mx-auto mt-5 max-w-2xl text-lg text-gray-700">
                        Enter your birth details and get a friendly weekly report in your preferred language.
                    </p>

                    <div className="mx-auto mt-10 grid max-w-4xl gap-6 md:grid-cols-3">
                        <Feature title="🌟 Star / Rasi" desc="Clear and simple insights." />
                        <Feature title="🔮 Past Week" desc="A gentle reflection of what happened." />
                        <Feature title="🌙 Next Week" desc="Encouraging guidance for the coming days." />
                    </div>

                    <div className="mt-10">
                        <SignedOut>
                            <SignInButton mode="modal">
                                <button className="rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-8 py-3 text-white hover:from-indigo-700 hover:to-purple-700">
                                    Get Started
                                </button>
                            </SignInButton>
                        </SignedOut>

                        <SignedIn>
                            <Link href="/product">
                                <button className="rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-8 py-3 text-white hover:from-indigo-700 hover:to-purple-700">
                                    Generate My Report
                                </button>
                            </Link>
                        </SignedIn>
                    </div>
                </section>

                <footer className="pb-8 text-center text-sm text-gray-600">
                    Private • Personalized • AI-powered
                </footer>
            </div>
        </main>
    );
}

function Feature({ title, desc }: { title: string; desc: string }) {
    return (
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="text-2xl">{title}</div>
            <p className="mt-2 text-sm text-gray-600">{desc}</p>
        </div>
    );
}

