import React, { useState } from "react";
import {
  User,
  Lock,
  Sparkles,
  LogIn,
  UserPlus,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  GraduationCap,
  KeyRound,
  BookOpen,
  Code2,
} from "lucide-react";
import { api, setToken, setTeacherToken } from "../../services/api";
import { soundManager } from "../../services/audio";
import { speechService } from "../../services/speechService";

interface LoginPageProps {
  onLoginSuccess: (studentName: string) => void;
  onTeacherLoginSuccess: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({
  onLoginSuccess,
  onTeacherLoginSuccess,
}) => {
  const [loginRole, setLoginRole] = useState<"student" | "teacher">("student");

  // Student form state
  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState("student");
  const [password, setPassword] = useState("python123");
  const [name, setName] = useState("Dev Mitran");

  // Teacher credentials state
  const [teacherUsername, setTeacherUsername] = useState("teacher");
  const [teacherPassword, setTeacherPassword] = useState("teach123");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleStudentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    soundManager.playClick();

    try {
      if (isRegister) {
        if (!name.trim()) throw new Error("Please enter your name");
        if (!username.trim()) throw new Error("Please choose a nickname or username");
        if (!password.trim()) throw new Error("Please enter a password");

        const regRes = await api.register(username.trim(), name.trim(), password.trim());
        if (regRes.access_token) {
          setToken(regRes.access_token);
          soundManager.playSuccess();
          speechService.speak(`Welcome to PyQuest, ${name.trim()}! Your coding adventure begins now!`, { priority: "high" });
          onLoginSuccess(regRes.student?.name || name.trim());
        }
      } else {
        const loginRes = await api.login(username.trim(), password.trim());
        if (loginRes.access_token) {
          setToken(loginRes.access_token);
          soundManager.playSuccess();
          const studentName = loginRes.student?.name || "Dev Mitran";
          speechService.speak(`Welcome back, ${studentName.split(" ")[0]}! Let's continue your Python quest!`, { priority: "high" });
          onLoginSuccess(studentName);
        }
      }
    } catch (err: any) {
      soundManager.playMistake();
      setError(err.message || "Failed to log in. Please check your details and try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleQuickLoginDevMitran = async () => {
    soundManager.playClick();
    setLoading(true);
    setError(null);
    try {
      const loginRes = await api.login("student", "python123");
      if (loginRes.access_token) {
        setToken(loginRes.access_token);
        soundManager.playSuccess();
        const studentName = loginRes.student?.name || "Dev Mitran";
        speechService.speak(`Welcome back, ${studentName}! Ready to code?`, { priority: "high" });
        onLoginSuccess(studentName);
      }
    } catch {
      // Fallback offline login
      setToken("offline_token");
      onLoginSuccess("Dev Mitran");
    } finally {
      setLoading(false);
    }
  };

  const handleTeacherSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    soundManager.playClick();

    try {
      const res = await api.teacherLogin(teacherUsername.trim(), teacherPassword.trim());
      if (res.access_token) {
        setTeacherToken(res.access_token);
        soundManager.playSuccess();
        speechService.speak(`Welcome Instructor ${res.teacher?.name || "Teacher"}! All 75 lesson manuals are ready.`, { priority: "high" });
        onTeacherLoginSuccess();
      }
    } catch (err: any) {
      soundManager.playMistake();
      setError(err.message || "Invalid teacher username or password. Default is teacher / teach123");
    } finally {
      setLoading(false);
    }
  };

  const handleQuickTeacherLogin = async () => {
    soundManager.playClick();
    setLoading(true);
    setError(null);
    try {
      const res = await api.teacherLogin("teacher", "teach123");
      if (res.access_token) {
        setTeacherToken(res.access_token);
      }
      soundManager.playSuccess();
      speechService.speak("Welcome to the Instructor Command Center! All lesson manuals and student tracking are ready.", { priority: "high" });
      onTeacherLoginSuccess();
    } catch {
      // Offline fallback
      setTeacherToken("offline_teacher_token");
      onTeacherLoginSuccess();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-4 sm:p-6 bg-gradient-to-b from-slate-900 via-indigo-950/60 to-slate-950">
      <div className="w-full max-w-md">
        {/* Brand Card Header */}
        <div className="text-center space-y-3 mb-6">
          <div className="w-16 h-16 mx-auto rounded-3xl bg-gradient-to-tr from-amber-400 via-orange-500 to-indigo-600 flex items-center justify-center text-4xl shadow-xl shadow-indigo-500/20 animate-bounce-slow">
            {loginRole === "student" ? "🤖" : "👨‍🏫"}
          </div>
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Welcome to <span className="bg-gradient-to-r from-cyan-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">PyQuest</span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 font-medium">
              {loginRole === "student"
                ? "Your Python Learning Adventure"
                : "Instructor Teaching Portal & Curriculum Guide"}
            </p>
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-[11px] font-semibold text-cyan-300">
            <Sparkles className="w-3 h-3 text-cyan-400" />
            <span>Progress automatically saved permanently on every visit</span>
          </div>
        </div>

        {/* Main Portal Box */}
        <div className="rounded-3xl bg-slate-900/90 border border-indigo-500/30 p-6 sm:p-8 shadow-2xl backdrop-blur-xl space-y-5">
          {/* Top Role Switcher: Student vs Teacher */}
          <div className="grid grid-cols-2 gap-2 p-1 bg-slate-950/80 rounded-2xl border border-slate-800 text-xs font-black">
            <button
              type="button"
              onClick={() => {
                soundManager.playClick();
                setLoginRole("student");
                setError(null);
              }}
              className={`py-2.5 px-3 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2 ${
                loginRole === "student"
                  ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/20"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <span>🎒 Student</span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundManager.playClick();
                setLoginRole("teacher");
                setError(null);
              }}
              className={`py-2.5 px-3 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2 ${
                loginRole === "teacher"
                  ? "bg-gradient-to-r from-amber-500 to-orange-600 text-slate-950 shadow-md shadow-amber-500/20 font-black"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <span>👨‍🏫 Teacher / Guide</span>
            </button>
          </div>

          {/* Error Message Alert */}
          {error && (
            <div className="p-3 rounded-xl bg-rose-950/50 border border-rose-500/40 text-rose-300 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
              <span>{error}</span>
            </div>
          )}

          {/* ================= STUDENT PORTAL ================= */}
          {loginRole === "student" && (
            <div className="space-y-5">
              {/* Quick One-Click Dev Mitran Access Card */}
              <div className="bg-gradient-to-r from-indigo-900/50 via-purple-900/40 to-cyan-900/40 border border-cyan-400/30 rounded-2xl p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">⚡</span>
                    <span className="text-xs font-black text-cyan-200 uppercase tracking-wider">
                      Quick Profile Access
                    </span>
                  </div>
                  <span className="text-[10px] text-emerald-400 font-bold bg-emerald-950/60 border border-emerald-500/30 px-2 py-0.5 rounded-full">
                    Saved & Ready
                  </span>
                </div>
                <p className="text-xs text-slate-300">
                  Continue as <strong className="text-white">Dev Mitran</strong> with all completed lessons and test progress preserved.
                </p>
                <button
                  type="button"
                  onClick={handleQuickLoginDevMitran}
                  disabled={loading}
                  className="w-full mt-2 py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 text-slate-950 font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg hover:scale-102 transition-all cursor-pointer disabled:opacity-50"
                >
                  <span>Continue as Dev Mitran</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="relative flex items-center justify-center">
                <div className="border-t border-slate-800 w-full"></div>
                <span className="bg-slate-900 px-3 text-[11px] font-bold text-slate-500 uppercase tracking-wider select-none shrink-0">
                  Or Use Account
                </span>
                <div className="border-t border-slate-800 w-full"></div>
              </div>

              {/* Form Tabs: Login vs Register */}
              <div className="flex bg-slate-950/70 p-1 rounded-xl border border-slate-800 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => {
                    soundManager.playClick();
                    setIsRegister(false);
                    setError(null);
                  }}
                  className={`flex-1 py-2 rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                    !isRegister ? "bg-indigo-600 text-white shadow-sm" : "text-slate-400 hover:text-white"
                  }`}
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span>Log In</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    soundManager.playClick();
                    setIsRegister(true);
                    setError(null);
                  }}
                  className={`flex-1 py-2 rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                    isRegister ? "bg-indigo-600 text-white shadow-sm" : "text-slate-400 hover:text-white"
                  }`}
                >
                  <UserPlus className="w-3.5 h-3.5" />
                  <span>New Student</span>
                </button>
              </div>

              {/* Input Form */}
              <form onSubmit={handleStudentSubmit} className="space-y-4">
                {isRegister && (
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-300 block">
                      Student Name
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Dev Mitran"
                        className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl py-2.5 pl-9 pr-3 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>
                )}

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-300 block">
                    Username / Nickname
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="e.g. student"
                      required
                      className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl py-2.5 pl-9 pr-3 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-300 block">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      required
                      className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl py-2.5 pl-9 pr-3 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs sm:text-sm shadow-lg hover:shadow-indigo-500/20 transition-all cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <span>Loading...</span>
                  ) : isRegister ? (
                    <>
                      <UserPlus className="w-4 h-4" />
                      <span>Create Student Profile</span>
                    </>
                  ) : (
                    <>
                      <LogIn className="w-4 h-4" />
                      <span>Log In to PyQuest</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          )}

          {/* ================= TEACHER / INSTRUCTOR PORTAL ================= */}
          {loginRole === "teacher" && (
            <div className="space-y-5">
              {/* Quick One-Click Instructor Access Card */}
              <div className="bg-gradient-to-r from-amber-500/20 via-orange-500/15 to-indigo-500/20 border-2 border-amber-400/40 rounded-2xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-amber-400" />
                    <span className="text-xs font-black text-amber-300 uppercase tracking-wider">
                      Instructor Access Pass
                    </span>
                  </div>
                  <span className="text-[10px] text-amber-300 font-bold bg-amber-950/60 border border-amber-500/30 px-2 py-0.5 rounded-full">
                    Teacher Mode
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Open the full instructor dossier with level-by-level lesson guides, whiteboard code, full solutions, and verbal student prompts.
                </p>
                <button
                  type="button"
                  onClick={handleQuickTeacherLogin}
                  className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 hover:scale-[1.02] transition-all cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Enter Teacher Command Center</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Key Teacher Capabilities Summary */}
              <div className="bg-slate-950/80 rounded-2xl p-3.5 border border-slate-800 space-y-2 text-xs">
                <div className="text-[11px] font-black uppercase tracking-wider text-slate-400">
                  Included in Instructor Mode:
                </div>
                <ul className="space-y-1.5 text-slate-300">
                  <li className="flex items-center gap-2">
                    <BookOpen className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                    <span><strong>All 15 Levels:</strong> Deep conceptual breakdown & analogies</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Code2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                    <span><strong>Blackboard Demos:</strong> Line-by-line teacher walkthroughs</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span><strong>Full Solutions:</strong> Verified code & student variations</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-sm shrink-0">📢</span>
                    <span><strong>"Tell Student" Prompts:</strong> Pre-written verbal assignments</span>
                  </li>
                </ul>
              </div>

              {/* Teacher credentials input form */}
              <form onSubmit={handleTeacherSubmit} className="space-y-3">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-300 block">
                    Teacher Username
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="text"
                      value={teacherUsername}
                      onChange={(e) => setTeacherUsername(e.target.value)}
                      placeholder="e.g. teacher"
                      required
                      className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-xl py-2.5 pl-9 pr-3 text-xs sm:text-sm text-white placeholder-slate-600 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-300 block">
                    Teacher Password
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="password"
                      value={teacherPassword}
                      onChange={(e) => setTeacherPassword(e.target.value)}
                      placeholder="••••••••"
                      required
                      className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-xl py-2.5 pl-9 pr-3 text-xs sm:text-sm text-white placeholder-slate-600 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 font-bold text-xs sm:text-sm border border-slate-700 transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <ShieldCheck className="w-4 h-4 text-amber-400" />
                  <span>Authenticate as Instructor</span>
                </button>
              </form>
            </div>
          )}

          {/* Persistent Progress Assurance */}
          <div className="pt-2 border-t border-slate-800/80 flex items-center justify-center gap-2 text-[11px] text-slate-400">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>Dual-layer offline & cloud sync active</span>
          </div>
        </div>
      </div>
    </div>
  );
};
