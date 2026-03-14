import React, { useState } from "react";
import { ChevronLeft, Send, Award } from "lucide-react";

const topicQuestions: Record<string, { question: string; answer: string }[]> = {
  frontend: [
    {
      question: "What is the virtual DOM in React?",
      answer: "A lightweight in-memory representation of the real DOM",
    },
    {
      question: "What does useState do?",
      answer: "Allows functional components to have state and update UI",
    },
    {
      question: "How do you pass props?",
      answer: "By adding properties when using a component tag",
    },
  ],
  backend: [
    {
      question: "What is REST?",
      answer: "Representational State Transfer architecture for APIs",
    },
    { question: "Which HTTP method creates new data?", answer: "POST" },
    {
      question: "What is middleware in Express?",
      answer: "A function that runs between request and response",
    },
    {
      question: "What is SQL used for?",
      answer: "To query and manage relational databases",
    },
  ],
  python: [
    { question: "How do you define a function?", answer: "def functionName" },
    { question: "Which loop is for iterable objects?", answer: "for" },
    { question: "How do you create a list?", answer: "Using square brackets" },
    {
      question: "What does PEP8 help with?",
      answer: "Python style and readability guidelines",
    },
  ],
  behavioral: [
    {
      question: "How do you handle tight deadlines?",
      answer: "By prioritizing tasks and communicating clearly",
    },
    {
      question: "Give an example of teamwork.",
      answer: "Working with peers to complete a project",
    },
    {
      question: "How should you respond to feedback?",
      answer: "Listen, reflect, and improve",
    },
    {
      question: "Describe a time you solved a difficult problem.",
      answer:
        "I analyzed data, iterated solutions, and delivered a successful result",
    },
  ],
};

const InterviewPage: React.FC = () => {
  const [topic, setTopic] = useState<string | null>(null);
  const [list, setList] = useState<{ question: string; answer: string }[]>([]);
  const [idx, setIdx] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<string[]>([]);

  const startInterview = (selectedTopic: string) => {
    const key = selectedTopic.toLowerCase().includes("frontend")
      ? "frontend"
      : selectedTopic.toLowerCase().includes("backend")
        ? "backend"
        : selectedTopic.toLowerCase().includes("python")
          ? "python"
          : "behavioral";
    const selected = topicQuestions[key] || topicQuestions.behavioral;
    setTopic(selectedTopic);
    setList(selected);
    setIdx(0);
    setMessages([`Interviewer: ${selected[0].question}`]);
    setFeedback("");
    setInput("");
  };

  const handleSend = () => {
    if (!input.trim() || idx >= list.length) return;
    const current = list[idx];
    const userAns = input.trim().toLowerCase();
    const correct = current.answer.toLowerCase();
    const isCorrect =
      correct.split(" ").every((word) => userAns.includes(word)) ||
      userAns.includes(correct.split(" ")[0]);

    const nextMessages = [`You: ${input}`];
    if (isCorrect) {
      setFeedback("Great answer! That is correct. Next question...");
      nextMessages.push("Interviewer: Good response.");
    } else {
      setFeedback(
        `Not quite. Correct answer: ${current.answer}. Next question...`,
      );
      nextMessages.push(`Interviewer: Correct answer is ${current.answer}.`);
    }

    const nextIdx = idx + 1;
    if (nextIdx < list.length) {
      nextMessages.push(`Interviewer: ${list[nextIdx].question}`);
    } else {
      nextMessages.push(
        "Interviewer: Great session! You completed the interview.",
      );
    }

    setMessages((prev) => [...prev, ...nextMessages]);
    setInput("");
    setIdx(nextIdx);
  };

  if (!topic) {
    return (
      <div className="max-w-4xl mx-auto py-12">
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold">Mock Interview</h2>
          <p className="text-slate-500">
            Choose a topic to start practice with instant feedback.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Object.keys(topicQuestions).map((t) => (
            <button
              key={t}
              onClick={() => startInterview(t)}
              className="glass-card p-6 rounded-2xl border border-slate-200 text-left hover:border-indigo-500"
            >
              <h3 className="font-bold">{t}</h3>
              <p className="text-slate-500 text-sm mt-2">
                {topicQuestions[t][0].question}
              </p>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      <div className="flex items-center justify-between">
        <button
          onClick={() => setTopic(null)}
          className="text-indigo-600 font-semibold flex items-center gap-1"
        >
          <ChevronLeft size={16} /> Back
        </button>
        <div className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full font-bold">
          Topic: {topic}
        </div>
      </div>
      <div className="glass-card p-4 rounded-xl bg-white border border-slate-200">
        <div className="space-y-2">
          {messages.map((m, i) => (
            <div key={i} className="text-sm whitespace-pre-line">
              {m}
            </div>
          ))}
        </div>
      </div>
      <div className="glass-card p-3 rounded-xl border border-slate-200">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={3}
          className="w-full border rounded-lg p-2"
          placeholder="Type your answer..."
        />
        <div className="flex items-center justify-between mt-2">
          <span className="text-xs text-slate-500">
            Answer and press send to continue.
          </span>
          <button
            onClick={handleSend}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg"
          >
            Send <Send size={14} className="inline-block ml-1" />
          </button>
        </div>
      </div>
      {feedback && (
        <div className="text-sm p-3 bg-slate-100 rounded-lg border border-slate-200">
          {feedback}
        </div>
      )}
    </div>
  );
};

export default InterviewPage;
