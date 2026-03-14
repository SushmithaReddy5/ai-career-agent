import React from "react";
import {
  Target,
  Trophy,
  Award,
  TrendingUp,
  Clock,
  ChevronRight,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart as ReLineChart,
  Line,
} from "recharts";

const skillData = [
  { name: "React", level: 85 },
  { name: "TypeScript", level: 70 },
  { name: "Node.js", level: 60 },
  { name: "Python", level: 75 },
  { name: "Design", level: 50 },
];

const activityData = [
  { day: "Mon", activities: 4 },
  { day: "Tue", activities: 7 },
  { day: "Wed", activities: 5 },
  { day: "Thu", activities: 8 },
  { day: "Fri", activities: 12 },
  { day: "Sat", activities: 6 },
  { day: "Sun", activities: 3 },
];

interface DashboardProps {
  user?: {
    resumeScore: number;
    quizzesTaken: number;
    interviewsDone: number;
    progressPercent: number;
    skills: string[];
  };
}

const Dashboard: React.FC<DashboardProps> = ({ user }) => {
  const resumeScore = user?.resumeScore ?? 0;
  const skillsMastery = user?.skillScore ? Math.min(100, user.skillScore) : 45;
  const quizzesTaken = user?.quizzesTaken ?? 0;
  const interviews = user?.interviewsDone ?? 0;
  const progress = user?.progressPercent ?? 10;

  const skillData = [
    { name: "React", level: 10 + Math.floor(progress / 2) },
    { name: "TypeScript", level: 8 + Math.floor(progress / 2.5) },
    { name: "Node.js", level: 6 + Math.floor(progress / 3) },
    { name: "Python", level: 12 + Math.floor(progress / 3) },
    { name: "DSA", level: 5 + Math.floor(progress / 2) },
  ];

  return (
    <div className="space-y-8">
      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          {
            label: "Resume Score",
            value: `${resumeScore}/100`,
            icon: Target,
            color: "indigo",
          },
          {
            label: "Skills Mastery",
            value: `${skillsMastery}%`,
            icon: Award,
            color: "blue",
          },
          {
            label: "Quizzes Taken",
            value: `${quizzesTaken}`,
            icon: Trophy,
            color: "orange",
          },
          {
            label: "Interviews",
            value: `${interviews}`,
            icon: Clock,
            color: "green",
          },
        ].map((stat, i) => (
          <div
            key={i}
            className="glass-card p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow"
          >
            <div
              className={`w-12 h-12 bg-${stat.color}-100 text-${stat.color}-600 rounded-xl flex items-center justify-center mb-4`}
            >
              <stat.icon size={24} />
            </div>
            <p className="text-sm font-medium text-slate-500 mb-1">
              {stat.label}
            </p>
            <h3 className="text-2xl font-bold text-slate-800">{stat.value}</h3>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Skills Chart */}
        <div className="lg:col-span-2 glass-card p-8 rounded-2xl shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-lg font-bold text-slate-800">
                Skill Proficiency
              </h3>
              <p className="text-sm text-slate-500">
                Self-assessment based on recent quizzes
              </p>
            </div>
            <TrendingUp className="text-indigo-500" />
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={skillData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#f1f5f9"
                />
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#64748b" }}
                />
                <YAxis hide />
                <Tooltip cursor={{ fill: "#f8fafc" }} />
                <Bar
                  dataKey="level"
                  fill="#4f46e5"
                  radius={[4, 4, 0, 0]}
                  barSize={40}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="glass-card p-8 rounded-2xl shadow-sm">
          <h3 className="text-lg font-bold text-slate-800 mb-6">
            Weekly Activity
          </h3>
          <div className="h-48 mb-6">
            <ResponsiveContainer width="100%" height="100%">
              <ReLineChart data={activityData}>
                <Line
                  type="monotone"
                  dataKey="activities"
                  stroke="#4f46e5"
                  strokeWidth={3}
                  dot={{ fill: "#4f46e5", r: 4 }}
                />
                <XAxis dataKey="day" hide />
                <Tooltip />
              </ReLineChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer">
              <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-700">
                  Finished React Quiz
                </p>
                <p className="text-xs text-slate-400">2 hours ago</p>
              </div>
              <ChevronRight size={16} className="text-slate-300" />
            </div>
            <div className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer">
              <div className="w-2 h-2 rounded-full bg-orange-500"></div>
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-700">
                  Updated Resume Profile
                </p>
                <p className="text-xs text-slate-400">Yesterday</p>
              </div>
              <ChevronRight size={16} className="text-slate-300" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
