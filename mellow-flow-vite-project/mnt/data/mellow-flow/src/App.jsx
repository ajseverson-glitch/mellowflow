import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Home, Heart, Trash2, Shirt, Utensils, Box, Wind, Droplets, CheckCircle2, RotateCcw } from "lucide-react";

const flows = {
  doom: {
    label: "Doom pile mode",
    time: "5–15 minutes",
    intro: "For the avoidance vortex pile. We are reducing friction, not fixing your life today.",
    gradient: "grad-doom",
    tasks: [
      { icon: Heart, text: "You are not required to finish this pile today. Containment still counts." },
      { icon: Trash2, text: "Remove obvious trash only. Ignore complicated items for now." },
      { icon: Shirt, text: "Pull out laundry, blankets, or soft items into one basket or pile." },
      { icon: Utensils, text: "Remove dishes, cups, or food containers first." },
      { icon: Box, text: "Sort remaining items only into: elsewhere, important paper, keep here, or not today." },
      { icon: Sparkles, text: "Contain the remaining pile neatly. Smaller chaos is still progress." },
      { icon: CheckCircle2, text: "Stop before burnout. You interrupted the spiral." },
    ],
  },
  frozen: {
    label: "Frozen",
    time: "2–5 minutes",
    intro: "No cleaning marathon. Just help your body unfreeze.",
    gradient: "grad-frozen",
    tasks: [
      { icon: Wind, text: "Take one slow breath. Drop your shoulders. Unclench your jaw." },
      { icon: Droplets, text: "Take a sip of water or bring water with you." },
      { icon: Trash2, text: "Pick up only the trash within arm’s reach." },
      { icon: CheckCircle2, text: "Stop here if needed. You still interrupted the spiral." },
    ],
  },
  low: {
    label: "Low capacity",
    time: "5 minutes",
    intro: "One tiny reset. Enough to make future-you’s path clearer.",
    gradient: "grad-low",
    tasks: [
      { icon: Trash2, text: "Collect obvious trash. No sorting. No judging." },
      { icon: Utensils, text: "Move dishes or cups to one dish zone." },
      { icon: Shirt, text: "Put clothes into one pile, basket, or hamper." },
      { icon: Heart, text: "Say: This is not a character flaw. This is a reset." },
    ],
  },
  medium: {
    label: "Medium capacity",
    time: "10 minutes",
    intro: "A gentle loop: remove friction, not achieve perfection.",
    gradient: "grad-medium",
    tasks: [
      { icon: Trash2, text: "Trash pass: wrappers, mail scraps, empty containers." },
      { icon: Utensils, text: "Dish pass: cups, plates, bowls to the kitchen." },
      { icon: Shirt, text: "Laundry pass: clothes into one place." },
      { icon: Box, text: "Put 5 things where they actually belong." },
      { icon: Sparkles, text: "Clear one small surface: table edge, chair, nightstand, or counter corner." },
    ],
  },
  okay: {
    label: "Okay-ish",
    time: "20 minutes",
    intro: "You have a little momentum. Use it without overdoing it.",
    gradient: "grad-okay",
    tasks: [
      { icon: Trash2, text: "Do a trash pass through the whole room." },
      { icon: Utensils, text: "Take dishes to the kitchen. Load or wash only if doable." },
      { icon: Shirt, text: "Start laundry, fold 5 things, or make one clean/dirty distinction." },
      { icon: Box, text: "Collect things that belong elsewhere, then deliver one category." },
      { icon: Sparkles, text: "Reset one anchor zone: bed, desk, couch, sink, or entryway." },
      { icon: Heart, text: "Before stopping, name what changed. Tiny progress counts." },
    ],
  },
};

const reframes = [
  "I do not have to finish the room. I only have to make the next choice.",
  "Mess is morally neutral. It is information, not a verdict.",
  "I can make this space easier to live in without making it perfect.",
  "Starting small is not failing. It is how nervous systems cooperate.",
  "A five-minute reset is still care.",
  "I am allowed to stop before I am exhausted.",
  "The goal is less friction, not a magazine photo.",
];

const sortPrompts = ["Trash", "Dishes", "Laundry", "Important paper", "Belongs elsewhere", "Keep here", "Not today box"];

export default function App() {
  const [flowKey, setFlowKey] = useState(null);
  const [step, setStep] = useState(0);
  const [completed, setCompleted] = useState([]);
  const [wins, setWins] = useState(0);
  const [note, setNote] = useState("");

  const flow = flowKey ? flows[flowKey] : null;
  const currentTask = flow?.tasks[step];
  const progress = flow ? Math.round((completed.length / flow.tasks.length) * 100) : 0;
  const reframe = useMemo(() => reframes[Math.floor(Math.random() * reframes.length)], [flowKey, step]);

  function startFlow(key) {
    setFlowKey(key);
    setStep(0);
    setCompleted([]);
    setNote("");
  }

  function finishStep() {
    if (!flow) return;
    const updated = completed.includes(step) ? completed : [...completed, step];
    setCompleted(updated);
    if (step < flow.tasks.length - 1) setStep(step + 1);
    else if (updated.length === flow.tasks.length) setWins(wins + 1);
  }

  function skipStep() {
    if (!flow) return;
    if (step < flow.tasks.length - 1) setStep(step + 1);
  }

  function resetHome() {
    setFlowKey(null);
    setStep(0);
    setCompleted([]);
    setNote("");
  }

  return (
    <main className="app-shell">
      <div className="container">
        <AnimatePresence mode="wait">
          {!flow ? (
            <motion.section key="home" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} className="space">
              <div className="center">
                <div className="logo"><Sparkles size={32} /></div>
                <h1>Mellow Flow</h1>
                <p className="muted" style={{ marginTop: 10 }}>A shame-free reset for clutter, mess, and frozen-brain days.</p>
              </div>

              <div className="card space">
                <p className="tiny muted" style={{ fontWeight: 800 }}>How much capacity do you have?</p>
                {Object.entries(flows).map(([key, item]) => (
                  <button key={key} onClick={() => startFlow(key)} className={`flow-btn ${item.gradient}`}>
                    <div className="row">
                      <div>
                        <div style={{ fontSize: 19, fontWeight: 850 }}>{item.label}</div>
                        <div className="tiny muted">{item.intro}</div>
                      </div>
                      <span className="pill">{item.time}</span>
                    </div>
                  </button>
                ))}
              </div>

              <div className="card">
                <p className="label">Today’s reframe</p>
                <p style={{ marginTop: 10, fontSize: 19, lineHeight: 1.45 }}>“Mess is morally neutral. It is information, not a verdict.”</p>
              </div>
            </motion.section>
          ) : (
            <motion.section key="flow" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} className="space">
              <div className={`hero ${flow.gradient}`}>
                <div className="row">
                  <div>
                    <p className="tiny muted" style={{ fontWeight: 800 }}>Current flow</p>
                    <h2>{flow.label}</h2>
                    <p className="tiny muted" style={{ marginTop: 6 }}>{flow.intro}</p>
                  </div>
                  <button className="home-btn" onClick={resetHome}><Home size={20} /></button>
                </div>
              </div>

              <div className="card space">
                <div className="row tiny muted"><span>{completed.length} of {flow.tasks.length} steps completed</span><span>{progress}%</span></div>
                <div className="progress-wrap"><div className="progress-bar" style={{ width: `${progress}%` }} /></div>
              </div>

              {currentTask && (
                <div className="card space" style={{ background: "white" }}>
                  <div className="icon-box">{React.createElement(currentTask.icon, { size: 32 })}</div>
                  <div>
                    <p className="tiny muted" style={{ fontWeight: 800 }}>Next tiny step</p>
                    <h3 style={{ marginTop: 6 }}>{currentTask.text}</h3>
                  </div>
                  <div className="actions">
                    <button onClick={finishStep} className="primary">Done</button>
                    <button onClick={skipStep} className="secondary">Skip kindly</button>
                  </div>
                </div>
              )}

              <div className="card space">
                <p className="label">Sorting helper</p>
                <div className="sort-grid">{sortPrompts.map((prompt) => <div key={prompt} className="sort-chip">{prompt}</div>)}</div>
              </div>

              <div className="card">
                <p className="label">Gentle thought</p>
                <p style={{ marginTop: 10, fontSize: 19, lineHeight: 1.45 }}>“{reframe}”</p>
              </div>

              {completed.length === flow.tasks.length && (
                <div className="card space" style={{ background: "white" }}>
                  <div className="row" style={{ justifyContent: "flex-start" }}>
                    <CheckCircle2 size={28} />
                    <div><h3>You completed a reset.</h3><p className="tiny muted">Wins logged today: {wins}</p></div>
                  </div>
                  <textarea value={note} onChange={(e) => setNote(e.target.value)} placeholder="What feels a little easier now?" />
                  <button onClick={() => startFlow(flowKey)} className="secondary full"><RotateCcw size={16} /> Start another gentle loop</button>
                </div>
              )}
            </motion.section>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
