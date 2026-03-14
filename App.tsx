import React, { useEffect, useState } from "react";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import ResumeAnalysisPage from "./pages/ResumeAnalysis";
import LearningPlanPage from "./pages/LearningPlan";
import QuizPage from "./pages/Quiz";
import JobSearchPage from "./pages/JobSearch";
import InterviewPage from "./pages/Interview";
import AuthPage from "./pages/Auth";
import { AppView, UserProfile } from "./types";

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);
  const [user, setUser] = useState<UserProfile | null>(null);

  useEffect(() => {
    const cached = localStorage.getItem("vidyamitra-user");
    if (cached) {
      setUser(JSON.parse(cached));
    }
  }, []);

  const updateUser = (changes: Partial<UserProfile>) => {
    setUser((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, ...changes };
      localStorage.setItem("vidyamitra-user", JSON.stringify(updated));
      return updated;
    });
  };

  const handleLogin = (profile: UserProfile) => {
    const loggedIn = {
      ...profile,
      quizzesTaken: profile.quizzesTaken || 0,
      interviewsDone: profile.interviewsDone || 0,
      progressPercent: profile.progressPercent || 0,
    };
    localStorage.setItem("vidyamitra-user", JSON.stringify(loggedIn));
    setUser(loggedIn);
    setCurrentView(AppView.DASHBOARD);
  };

  const handleLogout = () => {
    localStorage.removeItem("vidyamitra-user");
    setUser(null);
    setCurrentView(AppView.DASHBOARD);
  };

  const renderView = () => {
    if (!user) {
      return <AuthPage onLogin={handleLogin} />;
    }

    switch (currentView) {
      case AppView.DASHBOARD:
        return <Dashboard user={user} />;
      case AppView.RESUME_ANALYZE:
        return <ResumeAnalysisPage user={user} updateUser={updateUser} />;
      case AppView.LEARNING_PLAN:
        return <LearningPlanPage user={user} updateUser={updateUser} />;
      case AppView.QUIZ:
        return <QuizPage user={user} updateUser={updateUser} />;
      case AppView.JOB_SEARCH:
        return <JobSearchPage />;
      case AppView.INTERVIEW:
        return <InterviewPage />;
      case AppView.PROGRESS:
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glass-card p-8 rounded-3xl shadow-sm space-y-6">
              <h3 className="text-xl font-bold text-slate-800">
                Learning Milestone
              </h3>
              <div className="space-y-6">
                {[
                  {
                    label: "React Native Expert",
                    progress: 85,
                    color: "indigo",
                  },
                  {
                    label: "System Design Patterns",
                    progress: 40,
                    color: "blue",
                  },
                  {
                    label: "Python for Data Science",
                    progress: 65,
                    color: "orange",
                  },
                ].map((item, i) => (
                  <div key={i} className="space-y-2">
                    <div className="flex justify-between text-sm font-bold">
                      <span className="text-slate-700">{item.label}</span>
                      <span className={`text-${item.color}-600`}>
                        {item.progress}%
                      </span>
                    </div>
                    <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full bg-${item.color}-600 transition-all duration-1000`}
                        style={{ width: `${item.progress}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="glass-card p-8 rounded-3xl shadow-sm text-center flex flex-col items-center justify-center">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                ✅
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">
                Job Ready Status
              </h3>
              <p className="text-slate-500 mb-6">
                You are in the top 15% of candidates for Full-stack roles.
              </p>
              <div className="px-6 py-2 bg-green-600 text-white rounded-full font-bold text-sm shadow-md">
                92% Eligibility
              </div>
            </div>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  if (!user) {
    return renderView();
  }

  return (
    <Layout
      currentView={currentView}
      setView={setCurrentView}
      onLogout={handleLogout}
      user={user!}
    >
      {renderView()}
    </Layout>
  );
};

export default App;
