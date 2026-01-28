"use client";

import { FormEvent, useState } from "react";
import { useAuth, SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs";
import DatePicker from "react-datepicker";
import { fetchEventSource } from "@microsoft/fetch-event-source";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkBreaks from "remark-breaks";

export default function Product() {
    return (
        <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
            <div className="mx-auto max-w-4xl px-6 py-10">
                <div className="flex items-center justify-between">
                    <h1 className="text-xl font-bold text-gray-900">Astrology Consultation</h1>

                    <SignedIn>
                        <UserButton showName />
                    </SignedIn>
                </div>

                <SignedOut>
                    <div className="mt-8 rounded-xl border bg-white p-6">
                        <p className="text-gray-700">Please sign in to generate your report.</p>
                        <div className="mt-4">
                            <SignInButton mode="modal">
                                <button className="rounded-lg bg-indigo-600 px-5 py-2 text-white hover:bg-indigo-700">
                                    Sign In
                                </button>
                            </SignInButton>
                        </div>
                    </div>
                </SignedOut>

                <SignedIn>
                    <AstrologyForm />
                </SignedIn>
            </div>
        </main>
    );
}

function AstrologyForm() {
    const { getToken } = useAuth();

    // keep your variables same
    const [name, setName] = useState("Guest");
    const [dateOfBirth, setDateOfBirth] = useState<Date | null>(new Date("1995-01-01"));
    const [timeOfBirth, setTimeOfBirth] = useState("09:00");
    const [placeOfBirth, setPlaceOfBirth] = useState("Hyderabad, India");
    const [gender, setGender] = useState("Male");
    const [languageOfReport, setLanguageOfReport] = useState("English");

    const [output, setOutput] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSubmit(e: FormEvent) {
        e.preventDefault();
        setOutput("");
        setLoading(true);

        const jwt = await getToken();
        if (!jwt) {
            setOutput("Authentication required");
            setLoading(false);
            return;
        }

        const controller = new AbortController();
        let buffer = "";

        await fetchEventSource("/api", {
            signal: controller.signal,
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${jwt}`,
            },
            body: JSON.stringify({
                name,
                date_of_birth: dateOfBirth?.toISOString().slice(0, 10),
                time_of_birth: timeOfBirth,
                place_of_birth: placeOfBirth,
                gender,
                language_of_report: languageOfReport,
            }),
            onmessage(ev) {
                buffer += ev.data;
                setOutput(buffer);
            },
            onclose() {
                setLoading(false);
            },
            onerror(err) {
                console.error("SSE error:", err);
                controller.abort();
                setLoading(false);
            },
        });
    }

    return (
        <div className="mt-8 grid gap-6">
            <form onSubmit={handleSubmit} className="rounded-xl border bg-white p-6 shadow-sm">
                <div className="grid gap-4 md:grid-cols-2">
                    <Field label="Name">
                        <input className="w-full rounded-lg border px-3 py-2" value={name} onChange={(e) => setName(e.target.value)} />
                    </Field>

                    <Field label="Date of Birth">
                        <DatePicker
                            selected={dateOfBirth}
                            onChange={(date: Date | null) => setDateOfBirth(date)}
                            dateFormat="yyyy-MM-dd"
                            className="w-full rounded-lg border px-3 py-2"
                            required
                        />
                    </Field>

                    <Field label="Time of Birth">
                        <input type="time" className="w-full rounded-lg border px-3 py-2" value={timeOfBirth} onChange={(e) => setTimeOfBirth(e.target.value)} />
                    </Field>

                    <Field label="Place of Birth">
                        <input className="w-full rounded-lg border px-3 py-2" value={placeOfBirth} onChange={(e) => setPlaceOfBirth(e.target.value)} />
                    </Field>

                    <Field label="Gender">
                        <select className="w-full rounded-lg border px-3 py-2" value={gender} onChange={(e) => setGender(e.target.value)}>
                            <option>Male</option>
                            <option>Female</option>
                            <option>Other</option>
                        </select>
                    </Field>

                    <Field label="Language of Report">
                        <select className="w-full rounded-lg border px-3 py-2" value={languageOfReport} onChange={(e) => setLanguageOfReport(e.target.value)}>
                            <option>English</option>
                            <option>Telugu</option>
                            <option>Hindi</option>
                            <option>Tamil</option>
                            <option>Kannada</option>
                            <option>Malayalam</option>
                        </select>
                    </Field>
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="mt-5 w-full rounded-lg bg-indigo-600 py-3 font-semibold text-white hover:bg-indigo-700 disabled:bg-indigo-400"
                >
                    {loading ? "Generating..." : "Generate Astrology Report"}
                </button>
            </form>

            {output && (
                <section className="rounded-xl border bg-white p-6 shadow-sm">
                    <ReactMarkdown remarkPlugins={[remarkGfm, remarkBreaks]}>{output}</ReactMarkdown>
                </section>
            )}
        </div>
    );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
    return (
        <label className="grid gap-1 text-sm font-medium text-gray-700">
            {label}
            {children}
        </label>
    );
}
