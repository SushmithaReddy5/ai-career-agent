import React from "react";
import {
  LayoutDashboard,
  FileText,
  GraduationCap,
  BookOpen,
  MessageSquare,
  LineChart,
  Briefcase,
  LogOut,
  Bell,
} from "lucide-react";
import { AppView, UserProfile } from "../types";

interface LayoutProps {
  children: React.ReactNode;
  currentView: AppView;
  setView: (view: AppView) => void;
  onLogout?: () => void;
  user: UserProfile;
}

const Layout: React.FC<LayoutProps> = ({
  children,
  currentView,
  setView,
  onLogout,
  user,
}) => {
  const menuItems = [
    { id: AppView.DASHBOARD, label: "Dashboard", icon: LayoutDashboard },
    { id: AppView.RESUME_ANALYZE, label: "Resume Analysis", icon: FileText },
    { id: AppView.LEARNING_PLAN, label: "Career Planner", icon: GraduationCap },
    { id: AppView.QUIZ, label: "Skill Quiz", icon: BookOpen },
    { id: AppView.INTERVIEW, label: "Mock Interview", icon: MessageSquare },
    { id: AppView.PROGRESS, label: "My Progress", icon: LineChart },
    { id: AppView.JOB_SEARCH, label: "Job Board", icon: Briefcase },
  ];

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col hidden md:flex">
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg">
            V
          </div>
          <span className="text-xl font-bold text-slate-800">VidyaMitra</span>
        </div>

        <nav className="flex-1 px-4 py-4 space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setView(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  isActive
                    ? "bg-indigo-50 text-indigo-700 shadow-sm"
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-700"
                }`}
              >
                <Icon size={20} />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-100">
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-red-600 transition-colors"
          >
            <LogOut size={20} />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0">
          <h1 className="text-xl font-semibold text-slate-800">
            {menuItems.find((i) => i.id === currentView)?.label}
          </h1>
          <div className="flex items-center gap-6">
            <button className="text-slate-400 hover:text-slate-600">
              <Bell size={20} />
            </button>
            <div className="flex items-center gap-3 cursor-pointer">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-semibold text-slate-700">
                  {user?.name || "Your Name"}
                </p>
                <p className="text-xs text-slate-500">
                  {user?.role || "Student Developer"}
                </p>
              </div>
              <img
                src="https://picsum.photos/seed/user123/40/40"
                className="w-10 h-10 rounded-full border-2 border-indigo-100"
                alt="Profile"
              />
            </div>
          </div>
        </header>

        {/* Scrollable View Area */}
        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-6xl mx-auto space-y-8">{children}</div>
        </div>
      </main>
    </div>
  );
};

export default Layout;
