"use client";

import { useState } from "react";

const ACCENT: [number, number, number] = [30, 70, 55];
const accentStyle = { color: `hsl(${ACCENT[0]}, ${ACCENT[1]}%, ${ACCENT[2]}%)` };
const accentBg = { backgroundColor: `hsl(${ACCENT[0]}, ${ACCENT[1]}%, ${ACCENT[2]}%)` };
const accentRing = { "--tw-ring-color": `hsl(${ACCENT[0]}, ${ACCENT[1]}%, ${ACCENT[2]}%)` } as React.CSSProperties;

export default function AbstractWriterPage() {
  const [topic, setTopic] = useState("");
  const [methods, setMethods] = useState("");
  const [findings, setFindings] = useState("");
  const [plainLanguage, setPlainLanguage] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, methods, findings, plainLanguage }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setResult(data.result);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-gray-100">
      <div className="max-w-4xl mx-auto px-6 py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6" style={accentBg}>
            <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h1 className="text-4xl font-bold mb-3">Abstract Writer & Paper Summary</h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Generate a publication-ready abstract and plain-language summary from your research details.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5 mb-10">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2" htmlFor="topic">
              Paper Topic / Title <span style={accentStyle}>*</span>
            </label>
            <input
              id="topic"
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g., Effects of machine learning on diagnostic accuracy in radiology"
              required
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-opacity-60 transition-all"
              style={accentRing}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2" htmlFor="methods">
              Methods <span className="text-gray-500 font-normal">(optional)</span>
            </label>
            <textarea
              id="methods"
              value={methods}
              onChange={(e) => setMethods(e.target.value)}
              placeholder="Describe the study design, participants, data collection, and analysis approach..."
              rows={3}
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-opacity-60 transition-all resize-none"
              style={accentRing}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2" htmlFor="findings">
              Key Findings <span className="text-gray-500 font-normal">(optional)</span>
            </label>
            <textarea
              id="findings"
              value={findings}
              onChange={(e) => setFindings(e.target.value)}
              placeholder="Summarize your main results and statistical findings..."
              rows={3}
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-opacity-60 transition-all resize-none"
              style={accentRing}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2" htmlFor="plainLanguage">
              Plain-Language Audience Notes <span className="text-gray-500 font-normal">(optional)</span>
            </label>
            <input
              id="plainLanguage"
              type="text"
              value={plainLanguage}
              onChange={(e) => setPlainLanguage(e.target.value)}
              placeholder="e.g., Target audience is general public, patients, policymakers"
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-opacity-60 transition-all"
              style={accentRing}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 px-6 rounded-xl font-semibold text-white transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed hover:brightness-110 active:brightness-95"
            style={accentBg}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Generating Abstract...
              </span>
            ) : (
              "Generate Abstract & Summary"
            )}
          </button>
        </form>

        {error && (
          <div className="mb-8 p-4 bg-red-900/30 border border-red-800 rounded-xl text-red-300 text-sm">
            <strong>Error:</strong> {error}
          </div>
        )}

        {result && (
          <div className="bg-gray-800/60 border border-gray-700 rounded-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-700 flex items-center gap-2">
              <div className="w-3 h-3 rounded-full" style={accentBg} />
              <span className="text-sm font-medium text-gray-300">Generated Output</span>
            </div>
            <div className="p-6">
              <div className="text-gray-200 whitespace-pre-wrap leading-relaxed">{result}</div>
            </div>
          </div>
        )}

        <p className="text-center text-gray-600 text-xs mt-10">
          AI-generated content for research assistance only. Always verify and adapt for your target journal.
        </p>
      </div>
    </div>
  );
}
