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

  autosaveLesson: (
    levelId: number,
    lessonId: string,
    codeSubmitted: string,
    hintsUsed = 0,
    timeSpentDelta = 0
  ) =>
    request("/progress/lesson/autosave", {
      method: "POST",
      body: JSON.stringify({
        level_id: levelId,
        lesson_id: lessonId,
        code_submitted: codeSubmitted,
        hints_used: hintsUsed,
        time_spent_delta: timeSpentDelta,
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

// ==================== Offline-Resilient Task Sync Queue ====================
const PENDING_SYNC_KEY = "pyquest_pending_sync_v1";

interface PendingSyncItem {
  id: string;
  kind: "autosave_lesson" | "complete_lesson" | "submit_test";
  payload: any;
  createdAt: number;
}

export function queuePendingSync(
  kind: PendingSyncItem["kind"],
  payload: any
) {
  try {
    const raw = localStorage.getItem(PENDING_SYNC_KEY);
    const items: PendingSyncItem[] = raw ? JSON.parse(raw) : [];
    // Deduplicate autosave/complete items for the same lessonId so queue stays compact
    const filtered =
      kind === "autosave_lesson"
        ? items.filter(
            (it) =>
              !(
                it.kind === "autosave_lesson" &&
                it.payload.lessonId === payload.lessonId
              )
          )
        : items;

    filtered.push({
      id: `${kind}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      kind,
      payload,
      createdAt: Date.now(),
    });
    localStorage.setItem(PENDING_SYNC_KEY, JSON.stringify(filtered.slice(-50)));
  } catch {
    // Ignore storage quota errors
  }
}

export async function flushPendingSync(): Promise<number> {
  if (!getToken()) return 0;
  try {
    const raw = localStorage.getItem(PENDING_SYNC_KEY);
    const items: PendingSyncItem[] = raw ? JSON.parse(raw) : [];
    if (items.length === 0) return 0;

    const remaining: PendingSyncItem[] = [];
    let syncedCount = 0;

    for (const item of items) {
      try {
        if (item.kind === "autosave_lesson") {
          await api.autosaveLesson(
            item.payload.levelId,
            item.payload.lessonId,
            item.payload.codeSubmitted,
            item.payload.hintsUsed,
            item.payload.timeSpentDelta
          );
        } else if (item.kind === "complete_lesson") {
          await api.updateLessonProgress(
            item.payload.levelId,
            item.payload.lessonId,
            item.payload.hintsUsed,
            item.payload.codeSubmitted
          );
        } else if (item.kind === "submit_test") {
          await api.submitTest(
            item.payload.levelId,
            item.payload.timeSeconds,
            item.payload.hintsUsed,
            item.payload.answers
          );
        }
        syncedCount++;
      } catch {
        remaining.push(item);
      }
    }

    localStorage.setItem(PENDING_SYNC_KEY, JSON.stringify(remaining));
    return syncedCount;
  } catch {
    return 0;
  }
}
