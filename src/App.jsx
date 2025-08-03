import { useState, useEffect } from "react";

function App() {
  const [text, setText] = useState("");
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [aiReady, setAiReady] = useState(false);

  useEffect(() => {
    const checkReady = setInterval(() => {
      if (
        window.puter &&
        window.puter.ai &&
        typeof window.puter.ai.chat === "function"
      ) {
        setAiReady(true);
        clearInterval(checkReady);
      }
    }, 300);
    return () => clearInterval(checkReady);
  }, []);

  const summarizeText = async () => {
    setLoading(true);
    setSummary("");
    setError("");

    try {
      const response = await window.puter.ai.chat(`Please summarize this text in bullet points:\n\n${text}`);
      setSummary(response.message?.content || "No summary returned.");
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] flex flex-col items-center justify-center p-3 gap-6 text-[#e0e0e0]">
      <h1 className="text-6xl sm:text-8xl bg-gradient-to-r from-[#00c6ff] to-[#0072ff] bg-clip-text text-transparent text-center font-bold">
       AI BlinkText 
      </h1>

      <div className={`px-4 py-2 rounded-full text-sm ${aiReady ? "bg-green-600/20 text-green-300 border border-green-500/30" : "bg-yellow-600/20 text-yellow-300 border border-yellow-500/30"}`}>
        {aiReady ? "✅ AI Ready" : "⌛ Waiting for AI..."}
      </div>

      <div className="w-full max-w-2xl bg-[#1f1f2f] backdrop-blur-md border border-gray-700 rounded-3xl p-6 shadow-2xl">
        <textarea
          className="w-full h-40 p-4 bg-[#2b2b3d] border border-gray-600 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition duration-300 disabled:opacity-50 resize-none shadow-xl focus:shadow-cyan-700/70"
          placeholder="Paste your text here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          disabled={!aiReady}
        ></textarea>

        <button
          onClick={summarizeText}
          className="mt-4 px-6 py-3 bg-gradient-to-r from-[#00c6ff] to-[#0072ff] hover:opacity-80 text-white font-semibold rounded-2xl transition disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          disabled={!aiReady || loading || !text.trim()}
        >
          {loading ? (
            <div className="flex items-center gap-2">
              <div className="animate-spin w-4 h-4 border-2 border-white/30 border-t-white rounded-full"></div>
              Summarizing...
            </div>
          ) : (
            "Summarize"
          )}
        </button>

        <div className="mt-6 space-y-4 text-white">
          {summary && (
            <div className="p-4 bg-[#3a3a50] border border-gray-500 rounded-xl whitespace-pre-wrap">
              <ul className="list-disc list-inside space-y-1">
                {summary
                  .split(/\n+|\. +/)
                  .map((line, idx) =>
                    line.trim() ? <li key={idx}>{line.trim()}</li> : null
                  )}
              </ul>
            </div>
          )}

          {error && (
            <div className="p-4 bg-red-100 text-red-700 border border-red-300 rounded-xl">
              {error}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
