import React, { useState } from "react";
import {
  Upload,
  FileText,
  CheckCircle2,
  AlertCircle,
  Star,
  ArrowRight,
} from "lucide-react";
import { ResumeAnalysis } from "../types";

const getAnalysisFromText = (text: string): ResumeAnalysis => {
  const lower = text.toLowerCase();
  const score = Math.min(
    95,
    Math.max(
      40,
      50 +
        Math.floor(
          (lower.match(/react|typescript|node|python|java|sql/g)?.length || 0) *
            6,
        ),
    ),
  );
  return {
    score,
    summary:
      "Your resume has strong technical points; add measurable outcomes and keywords for applicant tracking systems.",
    strengths: [
      "Clean formatting",
      "Clear skills section",
      "Project problem statement",
    ],
    weaknesses: [
      "Add quantified achievements",
      "Add key technical keywords",
      "Add career objective clearly",
    ],
    suggestedSkills: [
      "Data Structures",
      "System Design",
      "Cloud Fundamentals",
      "Communication",
    ],
    atsOptimizations: [
      "Use exact role keywords from job description",
      "Use active verbs",
      "Keep section headings standard",
      "Use bullet lists for achievements",
    ],
  };
};

const ResumeAnalysisPage: React.FC = () => {
  const [resumeText, setResumeText] = useState("");
  const [analysis, setAnalysis] = useState<ResumeAnalysis | null>(null);
  const [loading, setLoading] = useState(false);

  const analyze = async (text: string) => {
    if (!text.trim() || text.trim().length < 80) {
      alert(
        "Please upload a valid resume or paste at least 80 characters of resume content.",
      );
      return;
    }
    if (!/(experience|education|skills|projects)/i.test(text)) {
      alert(
        "Resume text looks incomplete. Please upload a proper resume file or paste a full resume.",
      );
      return;
    }
    setLoading(true);
    try {
      const result = getAnalysisFromText(text);
      setAnalysis(result);
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const content = await file.text();
    setResumeText(content);
    analyze(content);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {!analysis ? (
        <div className="glass-card p-12 rounded-3xl shadow-sm text-center border-dashed border-2 border-slate-200">
          <div className="w-20 h-20 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <Upload size={32} />
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">
            Upload Your Resume
          </h2>
          <p className="text-slate-500 mb-8">
            Upload your resume file or paste text for instant analysis.
          </p>
          <input
            type="file"
            accept=".txt,.md,.pdf"
            onChange={handleFileUpload}
            className="mb-4"
          />
          <textarea
            className="w-full h-56 p-4 rounded-2xl bg-white border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all mb-4"
            placeholder="Paste your resume content here..."
            value={resumeText}
            onChange={(e) => setResumeText(e.target.value)}
          />
          <button
            onClick={() => analyze(resumeText)}
            disabled={loading || !resumeText.trim()}
            className="px-8 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 disabled:bg-slate-300 transition-all"
          >
            <FileText size={18} className="inline-block mr-2" />
            {loading ? "Analyzing..." : "Analyze Resume"}
          </button>
        </div>
      ) : (
        <div className="space-y-8 animate-in fade-in">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">Analysis Results</h2>
            <button
              onClick={() => setAnalysis(null)}
              className="text-indigo-600 font-medium hover:underline flex items-center gap-2"
            >
              Analyze Again <ArrowRight size={16} />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="glass-card p-6 rounded-2xl">
              <p className="text-sm font-medium text-slate-500">ATS Score</p>
              <h3 className="text-4xl font-bold text-indigo-700">
                {analysis.score}
              </h3>
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                Use keyword + results
              </p>
            </div>
            <div className="md:col-span-2 glass-card p-6 rounded-2xl">
              <p className="text-slate-700">{analysis.summary}</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-card p-5 rounded-xl">
              <h4 className="font-bold text-slate-800 mb-2 flex items-center gap-2">
                <CheckCircle2 size={16} /> Strengths
              </h4>
              <ul className="list-disc list-inside text-slate-600 space-y-1">
                {analysis.strengths.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="glass-card p-5 rounded-xl">
              <h4 className="font-bold text-slate-800 mb-2 flex items-center gap-2">
                <AlertCircle size={16} /> Improvements
              </h4>
              <ul className="list-disc list-inside text-slate-600 space-y-1">
                {analysis.weaknesses.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="glass-card p-5 rounded-xl">
            <h4 className="font-bold text-slate-800 mb-2">
              <Star size={16} /> Add these skills
            </h4>
            <div className="flex flex-wrap gap-2">
              {analysis.suggestedSkills.map((skill, i) => (
                <span
                  key={i}
                  className="px-2 py-1 rounded-full bg-indigo-100 text-indigo-700 text-xs"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResumeAnalysisPage;
