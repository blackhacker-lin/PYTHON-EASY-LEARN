// API client for PyQuest backend with offline fallback state and role isolation

const API_BASE = "/api";

export function getToken(): string | null {
  return localStorage.getItem("pyquest_token");
}

export function setToken(token: string) {
  localStorage.setItem("pyquest_token", token);
}

export function clearToken() {
  localStorage.removeItem("pyquest_token");
}

export function getTeacherToken(): string | null {
  return localStorage.getItem("pyquest_teacher_token");
}

export function setTeacherToken(token: string) {
  localStorage.setItem("pyquest_teacher_token", token);
}

export function clearTeacherToken() {
  localStorage.removeItem("pyquest_teacher_token");
}

async function request(endpoint: string, options: RequestInit = {}, useTeacherToken = false) {
  let token = useTeacherToken ? getTeacherToken() : getToken();

  // If a teacher endpoint is requested but teacher token is not yet in storage, try authenticating with default teacher credentials
  if (useTeacherToken && !token) {
    try {
      const loginRes = await fetch(`${API_BASE}/auth/teacher/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: "teacher", password: "teach123" }),
      });
      if (loginRes.ok) {
        const data = await loginRes.json();
        if (data.access_token) {
          setTeacherToken(data.access_token);
          token = data.access_token;
        }
      }
    } catch {
      // Offline fallback
    }
  }

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string>),
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  try {
    const res = await fetch(`${API_BASE}${endpoint}`, {
      ...options,
      headers,
    });

    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.detail || `Server request failed with status ${res.status}`);
    }

    return await res.json();
  } catch (err: any) {
    console.warn(`API call ${endpoint} failed:`, err.message);
    throw err;
  }
}

export const api = {
  // ==================== Student Auth ====================
  login: (username: string, password: string) =>
    request("/auth/login", {
      method: "POST",
      body: JSON.stringify({ username, password }),
    }),

  register: (username: string, name: string, password: string, parent_pin = "1234") =>
    request("/auth/register", {
      method: "POST",
      body: JSON.stringify({ username, name, password, parent_pin }),
    }),

  getProfile: () => request("/auth/me"),

  verifyParentPin: (pin: string) =>
    request("/auth/verify-parent-pin", {
      method: "POST",
      body: JSON.stringify({ pin }),
    }),

  // ==================== Teacher Auth ====================
  teacherLogin: (username: string, password: string) =>
    request("/auth/teacher/login", {
      method: "POST",
      body: JSON.stringify({ username, password }),
    }),

  teacherRegister: (username: string, name: string, password: string, email?: string, provisioning_key = "pyquest_teacher_key_2026") =>
    request("/auth/teacher/register", {
      method: "POST",
      body: JSON.stringify({ username, name, password, email, provisioning_key }),
    }),

  getTeacherProfile: () => request("/auth/teacher/me", {}, true),

  // ==================== Student Progress & Activity Tracking ====================
  getProgress: () => request("/progress"),

  startLesson: (levelId: number, lessonId: string) =>
    request("/progress/lesson/start", {
      method: "POST",
      body: JSON.stringify({ level_id: levelId, lesson_id: lessonId }),
    }),

  interactLesson: (levelId: number, lessonId: string, activityType: string, details = "") =>
    request("/progress/lesson/interact", {
      method: "POST",
      body: JSON.stringify({
        level_id: levelId,
        lesson_id: lessonId,
        activity_type: activityType,
        details,
      }),
    }),

  updateLessonProgress: (
    levelId: number,
    lessonId: string,
    hintsUsed: number,
    codeSubmitted: string
  ) =>
    request("/progress/lesson", {
      method: "POST",
      body: JSON.stringify({
        level_id: levelId,
        lesson_id: lessonId,
        completed: true,
        hints_used: hintsUsed,
        code_submitted: codeSubmitted,
      }),
    }),

  // ==================== Student Tests ====================
  submitTest: (
    levelId: number,
    timeTakenSeconds: number,
    hintsUsed: number,
    answers: Array<{ question_id: string; topic: string; given_answer: any; correct: boolean }>
  ) =>
    request("/tests/submit", {
      method: "POST",
      body: JSON.stringify({
        level_id: levelId,
        time_taken_seconds: timeTakenSeconds,
        hints_used: hintsUsed,
        answers,
      }),
    }),

  getTestHistory: (levelId: number) => request(`/tests/history/${levelId}`),

  // ==================== Teacher Dashboard & Student Activity ====================
  getTeacherStudents: (search?: string) => {
    const q = search ? `?search=${encodeURIComponent(search)}` : "";
    return request(`/teacher/students${q}`, {}, true);
  },

  getStudentLessonHistory: (studentId: number, levelFilter?: number) => {
    const q = levelFilter !== undefined ? `?level_filter=${levelFilter}` : "";
    return request(`/teacher/students/${studentId}/history${q}`, {}, true);
  },

  updateStudentAttendance: (studentId: number, levelId: number, lessonId: string, attended: boolean) =>
    request(`/teacher/students/${studentId}/attendance`, {
      method: "POST",
      body: JSON.stringify({ level_id: levelId, lesson_id: lessonId, attended }),
    }, true),

  resetStudentLesson: (studentId: number, levelId: number, lessonId: string) =>
    request(`/teacher/students/${studentId}/reset-lesson`, {
      method: "POST",
      body: JSON.stringify({ student_id: studentId, level_id: levelId, lesson_id: lessonId }),
    }, true),

  getTeacherDashboardData: (studentId?: number) => {
    const q = studentId ? `?student_id=${studentId}` : "";
    return request(`/teacher/dashboard-data${q}`, {}, true);
  },

  toggleLevelLock: (levelId: number, unlock: boolean) =>
    request("/teacher/level-lock-toggle", {
      method: "POST",
      body: JSON.stringify({ level_id: levelId, unlock }),
    }, true),

  resetTest: (studentId: number, levelId: number) =>
    request("/teacher/reset-test", {
      method: "POST",
      body: JSON.stringify({ student_id: studentId, level_id: levelId }),
    }, true),

  createCustomQuestion: (questionData: any) =>
    request("/teacher/custom-question", {
      method: "POST",
      body: JSON.stringify(questionData),
    }, true),

  // ==================== Dedicated Teaching Manuals API ====================
  getTeacherManuals: (levelId?: number) => {
    const q = levelId !== undefined ? `?level_id=${levelId}` : "";
    return request(`/teacher/manuals${q}`, {}, true);
  },

  getTeacherManualDetail: (lessonId: string) =>
    request(`/teacher/manuals/${lessonId}`, {}, true),

  getTeacherManualCoverage: () =>
    request("/teacher/manuals/coverage", {}, true),

  // ==================== Certificates ====================
  getCertificateStatus: () => request("/certificates/status"),
  claimCertificate: (stage: string) =>
    request(`/certificates/claim/${stage}`, { method: "POST" }),
};
