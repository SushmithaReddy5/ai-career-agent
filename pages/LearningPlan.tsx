import React, { useState } from "react";
import { Search, ExternalLink, Sparkles } from "lucide-react";
import { LearningRoadmap } from "../types";

const planSets: Record<string, LearningRoadmap> = {
  aws: {
    title: "AWS Cloud Engineer Roadmap",
    duration: "5 months",
    steps: [
      {
        phase: "Cloud Fundamentals",
        topics: ["AWS Core Services", "IAM", "VPC", "Networking"],
        resources: [
          {
            title: "AWS Cloud Practitioner",
            type: "article",
            url: "https://aws.amazon.com/training/",
          },
          {
            title: "AWS Beginners Playlist",
            type: "video",
            url: "https://www.youtube.com/watch?v=ulprqHHWlng",
          },
        ],
      },
      {
        phase: "Backend & DevOps",
        topics: ["Lambda", "API Gateway", "Docker", "CI/CD"],
        resources: [
          {
            title: "AWS Lambda Guide",
            type: "article",
            url: "https://docs.aws.amazon.com/lambda/index.html",
          },
          {
            title: "Deploy with CodePipeline",
            type: "video",
            url: "https://www.youtube.com/watch?v=tl0GQcKzj7M",
          },
        ],
      },
      {
        phase: "Data & Security",
        topics: ["DynamoDB", "S3", "Security Best Practices", "Monitoring"],
        resources: [
          {
            title: "AWS Well-Architected",
            type: "article",
            url: "https://aws.amazon.com/architecture/well-architected/",
          },
          {
            title: "AWS Security",
            type: "video",
            url: "https://www.youtube.com/watch?v=6B7j6Y9pV4g",
          },
        ],
      },
      {
        phase: "Placement Prep",
        topics: ["System Design", "DSA", "Mock Interviews", "Resume"],
        resources: [
          {
            title: "Naukri Interview Tips",
            type: "article",
            url: "https://www.naukri.com/blog/interview-tips",
          },
          {
            title: "Cracking the Coding Interview",
            type: "article",
            url: "https://www.geeksforgeeks.org/",
          },
        ],
      },
    ],
  },
  "backend developer": {
    title: "Backend Developer Roadmap",
    duration: "4 months",
    steps: [
      {
        phase: "Core Backend",
        topics: ["Node.js", "Express", "Databases", "REST APIs"],
        resources: [
          {
            title: "Node.js Guide",
            type: "article",
            url: "https://nodejs.dev/learn",
          },
          {
            title: "Express Tutorial",
            type: "video",
            url: "https://www.youtube.com/watch?v=L72fhGm1tfE",
          },
        ],
      },
      {
        phase: "Data & Storage",
        topics: ["SQL", "NoSQL", "Caching", "ORM"],
        resources: [
          {
            title: "PostgreSQL Tutorial",
            type: "article",
            url: "https://www.postgresql.org/docs/",
          },
          {
            title: "MongoDB Crash Course",
            type: "video",
            url: "https://www.youtube.com/watch?v=-56x56UppqQ",
          },
        ],
      },
      {
        phase: "System Design",
        topics: ["Scalability", "Load Balancing", "Microservices"],
        resources: [
          {
            title: "System Design Basics",
            type: "article",
            url: "https://www.educative.io/courses/grokking-the-system-design-interview",
          },
          {
            title: "Microservices Talk",
            type: "video",
            url: "https://www.youtube.com/watch?v=SwX_4zb6-IA",
          },
        ],
      },
      {
        phase: "Placement Prep",
        topics: ["DSA", "Resume", "Mock Interviews"],
        resources: [
          {
            title: "Naukri Interview Tips",
            type: "article",
            url: "https://www.naukri.com/blog/interview-tips",
          },
          {
            title: "Cracking the Coding Interview",
            type: "article",
            url: "https://www.geeksforgeeks.org/",
          },
        ],
      },
    ],
  },
  default: {
    title: "Computer Science Placement Roadmap",
    duration: "6 months",
    steps: [
      {
        phase: "Core Skills",
        topics: ["DSA", "OOP", "Database", "OS"],
        resources: [
          {
            title: "GeeksforGeeks DSA",
            type: "article",
            url: "https://www.geeksforgeeks.org/data-structures/",
          },
          {
            title: "CS Fundamentals",
            type: "video",
            url: "https://www.youtube.com/watch?v=8hly31xKli0",
          },
        ],
      },
      {
        phase: "Web & Cloud",
        topics: ["HTML/CSS", "JavaScript", "Node.js", "Cloud"],
        resources: [
          {
            title: "MDN Web Docs",
            type: "article",
            url: "https://developer.mozilla.org",
          },
          {
            title: "AWS Beginner",
            type: "video",
            url: "https://www.youtube.com/watch?v=ulprqHHWlng",
          },
        ],
      },
      {
        phase: "Interview Prep",
        topics: ["DSA", "System Design", "Resume"],
        resources: [
          {
            title: "Naukri Interview Tips",
            type: "article",
            url: "https://www.naukri.com/blog/interview-tips",
          },
          {
            title: "Crack the Interview",
            type: "article",
            url: "https://www.geeksforgeeks.org",
          },
        ],
      },
      {
        phase: "Placements",
        topics: ["Mock Tests", "Coding Challenges", "Aptitude"],
        resources: [
          {
            title: "Coding Ninjas",
            type: "video",
            url: "https://www.youtube.com/watch?v=0pqdM33ccSA",
          },
          {
            title: "Naukri Jobs",
            type: "article",
            url: "https://www.naukri.com",
          },
        ],
      },
    ],
  },
};

const selectPlan = (role: string) => {
  const normalized = role.trim().toLowerCase();
  if (normalized.includes("aws")) return planSets.aws;
  if (normalized.includes("backend")) return planSets["backend developer"];
  return planSets.default;
};

const LearningPlanPage: React.FC = () => {
  const [role, setRole] = useState("Frontend Developer");
  const [skills, setSkills] = useState("HTML, CSS, JavaScript");
  const [plan, setPlan] = useState<LearningRoadmap | null>(null);

  const handleGenerate = () => {
    const roadmap = selectPlan(role);
    setPlan({
      ...roadmap,
      title: `${role} Career Roadmap`,
      steps: roadmap.steps.map((s) => ({
        ...s,
        topics: s.topics.map((t) =>
          t.includes("JavaScript") && skills.toLowerCase().includes("python")
            ? "Python Basics"
            : t,
        ),
      })),
    });
  };

  return (
    <div className="space-y-8">
      <div className="glass-card p-6 rounded-3xl shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="text-sm font-bold text-slate-700">
              Target Role
            </label>
            <div className="relative">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                size={16}
              />
              <input
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-slate-200 rounded-xl"
              />
            </div>
          </div>
          <div>
            <label className="text-sm font-bold text-slate-700">
              Current Skills
            </label>
            <input
              value={skills}
              onChange={(e) => setSkills(e.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded-xl"
            />
          </div>
          <button
            onClick={handleGenerate}
            className="h-11 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700"
          >
            Design Path
          </button>
        </div>
      </div>

      {plan ? (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold">{plan.title}</h2>
              <p className="text-slate-500">
                Estimated duration: {plan.duration}
              </p>
            </div>
            <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs">
              Recommended
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {plan.steps.map((step, i) => (
              <div key={i} className="glass-card p-4 rounded-2xl">
                <h3 className="font-bold text-slate-800">{step.phase}</h3>
                <p className="text-xs text-slate-500 mt-1">
                  {step.topics.join(" • ")}
                </p>
                <div className="mt-3 space-y-2">
                  {step.resources.map((r, j) => (
                    <a
                      key={j}
                      href={r.url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 text-sm text-indigo-700 hover:text-indigo-900"
                    >
                      <Sparkles size={14} /> {r.title}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="glass-card p-8 rounded-2xl text-center text-slate-500">
          Generate your career plan to see steps and resources.
        </div>
      )}
    </div>
  );
};

export default LearningPlanPage;
