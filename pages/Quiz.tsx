import React, { useState } from "react";
import { Brain, ArrowRight, Timer, Award } from "lucide-react";
import { QuizQuestion } from "../types";
import { generateQuiz } from "../services/geminiService";

const questionBank: Record<string, QuizQuestion[]> = {
  "cloud computing": [
    {
      id: 1,
      question: "Which of these is a cloud compute service?",
      options: ["AWS Lambda", "Dockerfile", "CSS Grid", "MySQL"],
      correctAnswer: 0,
    },
    {
      id: 2,
      question: "What does SaaS stand for?",
      options: [
        "Software as a Service",
        "Storage as a Service",
        "Server as a Solution",
        "Security as a Service",
      ],
      correctAnswer: 0,
    },
    {
      id: 3,
      question: "Which is used for auto-scaling?",
      options: ["CloudWatch", "VS Code", "Postman", "GitHub"],
      correctAnswer: 0,
    },
    {
      id: 4,
      question: "What is IaaS?",
      options: [
        "Infrastructure as a Service",
        "Internet as a Service",
        "Integration as a Service",
        "Instance as a Service",
      ],
      correctAnswer: 0,
    },
    {
      id: 5,
      question: "Which is a managed database service?",
      options: ["Amazon RDS", "Node.js", "Nginx", "React"],
      correctAnswer: 0,
    },
  ],
  react: [
    {
      id: 10,
      question: "What does JSX compile into?",
      options: [
        "React.createElement calls",
        "Plain SQL",
        "CSS classes",
        "Python functions",
      ],
      correctAnswer: 0,
    },
  ],
  python: [
    {
      id: 100,
      question: "Which keyword defines a function in Python?",
      options: ["def", "func", "function", "lambda"],
      correctAnswer: 0,
    },
    {
      id: 101,
      question: "What is a Python list enclosed by?",
      options: ["[]", "{}", "()", "<>"],
      correctAnswer: 0,
    },
    {
      id: 102,
      question: "Which statement is used for iteration?",
      options: ["for", "if", "switch", "repeat"],
      correctAnswer: 0,
    },
    {
      id: 103,
      question: "How do you create a virtual environment?",
      options: [
        "python -m venv env",
        "python env install",
        "venv create",
        "install venv",
      ],
      correctAnswer: 0,
    },
    {
      id: 104,
      question: "Which method adds an item to list end?",
      options: ["append", "add", "push", "insert"],
      correctAnswer: 0,
    },
  ],
  backend: [
    {
      id: 200,
      question: "Which HTTP method is used to create resources?",
      options: ["POST", "GET", "DELETE", "PUT"],
      correctAnswer: 0,
    },
    {
      id: 201,
      question: "What does REST stand for?",
      options: [
        "Representational State Transfer",
        "Rapid Service Transfer",
        "Remote Execution Service",
        "Resource State Transition",
      ],
      correctAnswer: 0,
    },
    {
      id: 202,
      question: "Which database is NoSQL?",
      options: ["MongoDB", "MySQL", "PostgreSQL", "SQLite"],
      correctAnswer: 0,
    },
    {
      id: 203,
      question: "Which Node.js function starts a server?",
      options: ["listen", "start", "run", "serve"],
      correctAnswer: 0,
    },
    {
      id: 204,
      question: "What is middleware in Express?",
      options: [
        "Function between request and response",
        "Database layer",
        "Client-side code",
        "CSS style",
      ],
      correctAnswer: 0,
    },
  ],
  data: [
    {
      id: 300,
      question: "What is the time complexity of binary search?",
      options: ["O(log n)", "O(n)", "O(n^2)", "O(1)"],
      correctAnswer: 0,
    },
    {
      id: 301,
      question: "Which data structure uses FIFO?",
      options: ["Queue", "Stack", "Tree", "Graph"],
      correctAnswer: 0,
    },
    {
      id: 302,
      question: "What does SQL stand for?",
      options: [
        "Structured Query Language",
        "Simple Query Language",
        "Secure Query Log",
        "Structured Question Link",
      ],
      correctAnswer: 0,
    },
    {
      id: 303,
      question: "Which algorithm is used for shortest path?",
      options: ["Dijkstra", "Merge sort", "Bubble sort", "Binary search"],
      correctAnswer: 0,
    },
    {
      id: 304,
      question: "What is a hash table used for?",
      options: [
        "Fast key lookup",
        "Rendering UI",
        "Sending HTTP",
        "Storing images",
      ],
      correctAnswer: 0,
    },
  ],
  default: [
    {
      id: 20,
      question: "What is the purpose of version control?",
      options: ["Track code changes", "Create CSS", "Run SQL", "Train models"],
      correctAnswer: 0,
    },
    {
      id: 11,
      question: "Which hook is used to manage state?",
      options: ["useState", "useFetch", "useStyles", "useAuth"],
      correctAnswer: 0,
    },
    {
      id: 12,
      question: "To render lists, use map with keys to avoid",
      options: [
        "reconciliation errors",
        "server errors",
        "network issues",
        "compilation warnings",
      ],
      correctAnswer: 0,
    },
    {
      id: 13,
      question: "React uses a virtual DOM for",
      options: [
        "performance optimization",
        "security",
        "authentication",
        "database storage",
      ],
      correctAnswer: 0,
    },
    {
      id: 14,
      question: "Which is a React state management library?",
      options: ["Redux", "Bootstrap", "NPM", "Git"],
      correctAnswer: 0,
    },
  ],
};

const getQuiz = (topic: string): QuizQuestion[] => {
  const key = topic.trim().toLowerCase();
  let pool = questionBank.default;
  if (key.includes("cloud")) pool = questionBank["cloud computing"];
  else if (key.includes("react")) pool = questionBank.react;
  else if (key.includes("python")) pool = questionBank.python;
  else if (key.includes("backend")) pool = questionBank.backend;
  else if (key.includes("data")) pool = questionBank.data;
  return [...pool]
    .sort(() => Math.random() - 0.5)
    .slice(0, 5)
    .map((q, i) => ({ ...q, id: i }));
};

const QuizPage: React.FC = () => {
  const [topic, setTopic] = useState("Cloud Computing");
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [completed, setCompleted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [feedback, setFeedback] = useState("");

  const startQuiz = async () => {
    setLoading(true);
    setError("");
    setCurrentIdx(0);
    setScore(0);
    setSelectedOption(null);
    setCompleted(false);

    try {
      const aiQuestions = await generateQuiz(topic);
      if (Array.isArray(aiQuestions) && aiQuestions.length > 0) {
        const normalized = aiQuestions
          .slice(0, 5)
          .map((q, idx) => ({ ...q, id: idx }));
        setQuestions(normalized);
      } else {
        const q = getQuiz(topic);
        setQuestions(q);
      }
    } catch (err) {
      const q = getQuiz(topic);
      setQuestions(q);
      setError("Could not fetch AI quiz. Using local default questions.");
    }

    setLoading(false);
  };

  const handleNext = () => {
    const current = questions[currentIdx];
    if (selectedOption === null) return;
    if (selectedOption === current.correctAnswer) {
      setScore((s) => s + 1);
      setFeedback("Correct! Great work, next question.");
    } else {
      setFeedback(
        `That was wrong. Correct answer: ${current.options[current.correctAnswer]}.`,
      );
    }

    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((i) => i + 1);
      setSelectedOption(null);
    } else {
      setCompleted(true);
    }
  };

  if (completed) {
    const percentage = (score / questions.length) * 100;
    return (
      <div className="max-w-2xl mx-auto glass-card p-10 rounded-3xl shadow-lg text-center">
        <Award size={48} className="mx-auto text-indigo-600 mb-4" />
        <h2 className="text-3xl font-bold mb-2">Quiz completed!</h2>
        <p className="text-slate-600 mb-4">
          Your score: {score} / {questions.length} ({Math.round(percentage)}%)
        </p>
        <button
          onClick={startQuiz}
          className="bg-indigo-600 text-white px-5 py-2 rounded-xl"
        >
          Play Again
        </button>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="max-w-2xl mx-auto p-8">
        <h2 className="text-3xl font-bold mb-2">Skill Quiz</h2>
        <p className="text-slate-500 mb-4">
          Choose a topic and generate practice questions.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
          <input
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="p-3 border rounded-lg"
            placeholder="Topic"
          />
          <button
            onClick={startQuiz}
            disabled={loading}
            className="bg-indigo-600 text-white p-3 rounded-lg disabled:bg-slate-300"
          >
            {loading ? "Generating..." : "Start Quiz"}
          </button>
        </div>
        {error && (
          <div className="mb-4 p-3 rounded-lg bg-red-50 text-red-700 border border-red-200">
            {error}
          </div>
        )}
        <div className="grid grid-cols-2 gap-2 text-sm">
          {[
            "Java",
            "Cloud Computing",
            "React",
            "Data Science",
            "System Design",
          ].map((t) => (
            <button
              key={t}
              onClick={() => setTopic(t)}
              className="border border-slate-200 p-2 rounded-lg hover:bg-slate-100"
            >
              {t}
            </button>
          ))}
        </div>
      </div>
    );
  }

  const q = questions[currentIdx];
  return (
    <div className="max-w-3xl mx-auto space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="font-bold text-xl">
            Question {currentIdx + 1}/{questions.length}
          </h3>
          <p className="text-slate-500 text-sm">
            <Timer size={14} className="inline mr-1" />
            Practice mode
          </p>
        </div>
        <div className="w-40 h-2 bg-slate-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-indigo-600"
            style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
          />
        </div>
      </div>
      <div className="glass-card p-5 rounded-xl bg-white border border-slate-200">
        <h4 className="font-semibold text-slate-800 mb-3">{q.question}</h4>
        <div className="space-y-2">
          {q.options.map((opt, i) => (
            <button
              key={i}
              onClick={() => setSelectedOption(i)}
              className={`w-full text-left p-3 border rounded-xl ${selectedOption === i ? "border-indigo-600 bg-indigo-50" : "border-slate-200 hover:border-indigo-200"}`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>
      {feedback && (
        <div className="p-3 bg-slate-100 text-slate-700 rounded-xl">
          {feedback}
        </div>
      )}
      <button
        disabled={selectedOption === null}
        onClick={handleNext}
        className="w-full py-3 bg-indigo-600 text-white rounded-xl disabled:bg-slate-300"
      >
        {currentIdx + 1 === questions.length ? "Finish Quiz" : "Next Question"}{" "}
        <ArrowRight className="inline ml-2" size={16} />
      </button>
    </div>
  );
};

export default QuizPage;
