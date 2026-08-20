import { useState, useEffect } from "react";
import { Clock } from "lucide-react";

const QUESTIONS = [
  { q: "What does HTML stand for?", options: ["Hyper Trainer Marking Language", "Hyper Text Markup Language", "Hyper Text Marketing Language"], correct: 1 },
  { q: "Which company made JavaScript?", options: ["Microsoft", "Netscape", "Apple"], correct: 1 },
  { q: "Which CSS property sets text size?", options: ["font-style", "text-size", "font-size"], correct: 2 },
  { q: "Which tag links a CSS file?", options: ["<style>", "<link>", "<script>"], correct: 1 },
  { q: "What does DOM stand for?", options: ["Document Object Model", "Data Object Management", "Digital Object Model"], correct: 0 },
];

export default function ExamApp() {
  const [name, setName] = useState("");
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [time, setTime] = useState(120);

  useEffect(() => {
    if (!started || done) return;
    if (time === 0) { setDone(true); return; }
    const id = setTimeout(() => setTime((t) => t - 1), 1000);
    return () => clearTimeout(id);
  }, [started, done, time]);

  const answer = (i) => {
    if (i === QUESTIONS[index].correct) setScore((s) => s + 1);
    index + 1 < QUESTIONS.length ? setIndex(index + 1) : setDone(true);
  };

  const reset = () => {
    setName(""); setStarted(false); setIndex(0); setScore(0); setDone(false); setTime(120);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 flex items-center justify-center p-6">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/5 p-6">

        {!started && (
          <div className="text-center">
            <h1 className="text-xl font-bold text-white mb-4">Quick Quiz</h1>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="w-full bg-slate-900/60 border border-white/10 rounded-lg px-3 py-2 text-sm mb-3 focus:outline-none"
            />
            <button
              onClick={() => name.trim() && setStarted(true)}
              className="w-full bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-medium text-sm py-2 rounded-lg"
            >
              Start
            </button>
          </div>
        )}

        {started && !done && (
          <div>
            <div className="flex justify-between items-center mb-4 text-xs text-slate-400">
              <span>{index + 1} / {QUESTIONS.length}</span>
              <span className="flex items-center gap-1"><Clock size={12} /> {time}s</span>
            </div>
            <p className="text-white font-medium mb-4">{QUESTIONS[index].q}</p>
            <div className="space-y-2">
              {QUESTIONS[index].options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => answer(i)}
                  className="w-full text-left text-sm px-4 py-2.5 rounded-lg border border-white/10 bg-slate-900/40 hover:border-cyan-400/40 transition-colors"
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        )}

        {done && (
          <div className="text-center">
            <h2 className="text-lg font-bold text-white mb-1">Nice work, {name}</h2>
            <p className="text-slate-400 text-sm mb-5">
              You scored {score} out of {QUESTIONS.length}
            </p>
            <button
              onClick={reset}
              className="w-full text-sm py-2 rounded-lg border border-white/10 hover:bg-white/5"
            >
              Try Again
            </button>
          </div>
        )}

      </div>
    </div>
  );
}