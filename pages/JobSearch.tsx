import React, { useState } from "react";
import {
  Briefcase,
  MapPin,
  Search,
  ExternalLink,
  Globe,
  Filter,
} from "lucide-react";
import { searchJobs } from "../services/geminiService";

type Job = {
  title: string;
  company: string;
  location: string;
  description: string;
  url: string;
};

const jobs: Job[] = [
  {
    title: "Frontend Developer",
    company: "TechByte",
    location: "Remote",
    url: "https://www.naukri.com/",
    description: "React and TypeScript role with modern frontend stack.",
  },
  {
    title: "Backend Engineer",
    company: "CloudNova",
    location: "Bangalore",
    url: "https://www.naukri.com/",
    description: "Node.js APIs and database optimization.",
  },
  {
    title: "Full Stack Developer",
    company: "ByteCraft",
    location: "Hyderabad",
    url: "https://www.naukri.com/",
    description: "MERN stack with CI/CD and cloud deployment.",
  },
  {
    title: "Software Engineer",
    company: "DataWorks",
    location: "United States",
    url: "https://www.indeed.com",
    description: "Python backend platform and cloud integration.",
  },
  {
    title: "Frontend Developer",
    company: "RemoteSpace",
    location: "Remote",
    url: "https://www.naukri.com/",
    description: "React/Next.js role with global remote team.",
  },
];

const resources = [
  {
    name: "YouTube: React Full Course",
    url: "https://www.youtube.com/watch?v=w7ejDZ8SWv8",
  },
  {
    name: "Naukri: Interview Tips",
    url: "https://www.naukri.com/blog/interview-tips/",
  },
  {
    name: "Google: Technical Interview Questions",
    url: "https://www.google.com/search?q=technical+interview+questions",
  },
];

const JobSearchPage: React.FC = () => {
  const [role, setRole] = useState("Frontend Developer");
  const [location, setLocation] = useState("Remote");
  const [show, setShow] = useState(false);
  const [filtered, setFiltered] = useState<Job[]>(jobs);
  const [feedback, setFeedback] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const normalizeLocation = (value: string) => {
    return value
      .trim()
      .toLowerCase()
      .replace(/usa|us\b/g, "united states")
      .replace(/u\.s\.|u\.s\.a\./g, "united states");
  };

  const handleSearch = async () => {
    setLoading(true);
    setError("");
    setShow(false);
    setFeedback("Searching jobs...");

    try {
      const aiJobs = await searchJobs(role, location);
      const filteredJobs = aiJobs.length
        ? aiJobs
        : jobs.filter((job) => {
            const roleKey = role.trim().toLowerCase();
            const locKey = normalizeLocation(location);
            const jobLocation = normalizeLocation(job.location);
            const matchesRole = roleKey
              ? job.title.toLowerCase().includes(roleKey) ||
                job.description.toLowerCase().includes(roleKey)
              : true;
            const matchesLocation = locKey
              ? jobLocation.includes(locKey)
              : true;
            return matchesRole && matchesLocation;
          });

      setFiltered(filteredJobs.length ? filteredJobs : jobs);
      setFeedback(
        filteredJobs.length
          ? `Found ${filteredJobs.length} jobs for '${role}' in '${location}'.`
          : `No matched jobs found for '${role}' in '${location}'. Showing sample roles.`,
      );
      setShow(true);
    } catch (err) {
      setError("Could not fetch live jobs. Showing sample roles.");
      setFiltered(jobs);
      setShow(true);
    }

    setLoading(false);
  };

  return (
    <div className="space-y-6">
      <div className="glass-card p-5 rounded-3xl shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-end">
          <div>
            <label className="text-xs font-bold text-slate-500 uppercase">
              Role
            </label>
            <div className="relative">
              <Briefcase
                className="absolute left-2 top-1/2 -translate-y-1/2 text-slate-400"
                size={16}
              />
              <input
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full pl-8 p-2 border rounded-lg"
              />
            </div>
          </div>
          <div>
            <label className="text-xs font-bold text-slate-500 uppercase">
              Location
            </label>
            <div className="relative">
              <MapPin
                className="absolute left-2 top-1/2 -translate-y-1/2 text-slate-400"
                size={16}
              />
              <input
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full pl-8 p-2 border rounded-lg"
              />
            </div>
          </div>
          <button
            onClick={handleSearch}
            disabled={loading}
            className="h-11 bg-indigo-600 text-white rounded-xl font-bold disabled:bg-slate-400"
          >
            {loading ? "Searching..." : "Find Jobs"}
          </button>
        </div>
      </div>

      {!show ? (
        <div className="glass-card p-10 rounded-2xl text-center">
          <Globe size={40} className="mx-auto text-indigo-600 mb-3" />
          <p className="text-slate-600">
            Search available jobs and get resource links for study preparation.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {error && (
            <div className="p-3 rounded-xl bg-red-50 text-red-700 border border-red-200 text-sm">
              {error}
            </div>
          )}
          <div className="p-3 rounded-xl bg-indigo-50 text-indigo-700 border border-indigo-100 text-sm">
            {feedback}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {filtered.map((job) => (
              <div
                key={job.title}
                className="glass-card p-4 rounded-xl border border-slate-200"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-bold text-slate-800">{job.title}</h3>
                    <p className="text-xs text-slate-500">
                      {job.company} • {job.location}
                    </p>
                  </div>
                  <a
                    href={job.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-indigo-600 font-semibold"
                  >
                    Apply
                  </a>
                </div>
                <p className="text-slate-600 text-sm mt-2">{job.description}</p>
              </div>
            ))}
          </div>

          <div className="glass-card p-4 rounded-xl border border-slate-200">
            <h3 className="font-bold text-slate-800 mb-2">
              Study Resource Links
            </h3>
            <ul className="space-y-2 text-sm text-slate-700">
              {resources.map((res) => (
                <li key={res.name}>
                  <a
                    href={res.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-indigo-600 hover:underline"
                  >
                    {res.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default JobSearchPage;
