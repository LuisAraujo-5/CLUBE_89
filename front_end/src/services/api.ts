export const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3333/api';

export async function fetchApi<T = any>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const token = localStorage.getItem('c89_token');
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.error || 'Erro na comunicação com a API');
  }

  return data;
}

export const api = {
  // Auth
  login: (email: string, password: string) => fetchApi('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
  register: (name: string, email: string, password: string, acceptedTerms: boolean) =>
    fetchApi('/auth/register', { method: 'POST', body: JSON.stringify({ name, email, password, acceptedTerms }) }),
  acceptTerms: () => fetchApi('/auth/accept-terms', { method: 'POST' }),
  logout: () => fetchApi('/auth/logout', { method: 'POST' }),
  getMe: () => fetchApi('/auth/me'),
  forgotPassword: (email: string) => fetchApi('/auth/forgot-password', { method: 'POST', body: JSON.stringify({ email }) }),
  resetPassword: (token: string, password: string) => fetchApi('/auth/reset-password', { method: 'POST', body: JSON.stringify({ token, password }) }),
  changePassword: (currentPassword: string, newPassword: string) =>
    fetchApi('/auth/change-password', { method: 'POST', body: JSON.stringify({ currentPassword, newPassword }) }),

  // Courses
  // O usuário é identificado pelo token enviado no cabeçalho
  getCourses: () => fetchApi('/courses'),
  getMyCourses: () => fetchApi('/my-courses'),
  getCourseDetails: (courseId: string) => fetchApi(`/courses/${courseId}`),

  // Progress
  toggleProgress: (lessonId: string) => fetchApi('/lessons/progress', { method: 'POST', body: JSON.stringify({ lessonId }) }),

  // Checkout PIX
  processCheckout: (courseId: string, paymentMethod: string) => fetchApi('/checkout/pay', { method: 'POST', body: JSON.stringify({ courseId, paymentMethod }) }),

  // Admin
  createCourse: (data: any) => fetchApi('/admin/courses', { method: 'POST', body: JSON.stringify(data) }),
  createModule: (data: any) => fetchApi('/admin/modules', { method: 'POST', body: JSON.stringify(data) }),
  createLesson: (data: any) => fetchApi('/admin/lessons', { method: 'POST', body: JSON.stringify(data) }),
  grantCourtesy: (data: any) => fetchApi('/admin/courtesy', { method: 'POST', body: JSON.stringify(data) }),
  getSalesReport: () => fetchApi('/admin/sales-report'),
  createStudent: (name: string, email: string, password?: string) => fetchApi('/admin/students', { method: 'POST', body: JSON.stringify({ name, email, password }) }),


  // Superadmin
  getSuperadminUsers: () => fetchApi('/superadmin/users'),
  updateUserRole: (userId: string, role: string) => fetchApi('/superadmin/users/role', { method: 'PATCH', body: JSON.stringify({ userId, role }) }),
  deleteUser: (userId: string) => fetchApi(`/superadmin/users/${userId}`, { method: 'DELETE' }),
  generateResetLink: (userId: string) => fetchApi(`/superadmin/users/${userId}/reset-link`, { method: 'POST' }),

  getSuperadminPayments: () => fetchApi('/superadmin/payments'),
  updatePaymentStatus: (purchaseId: string, status: string) => fetchApi('/superadmin/payments/status', { method: 'PATCH', body: JSON.stringify({ purchaseId, status }) }),

  deleteCourse: (courseId: string) => fetchApi(`/superadmin/courses/${courseId}`, { method: 'DELETE' }),
  deleteModule: (moduleId: string) => fetchApi(`/superadmin/modules/${moduleId}`, { method: 'DELETE' }),
  deleteLesson: (lessonId: string) => fetchApi(`/superadmin/lessons/${lessonId}`, { method: 'DELETE' }),

  getSuperadminEngagement: () => fetchApi('/superadmin/engagement'),
  getSuperadminAtRiskStudents: () => fetchApi('/superadmin/at-risk-students'),
  markAttendance: (userId: string, status: 'PRESENT' | 'ABSENT') =>
    fetchApi('/admin/attendance', { method: 'POST', body: JSON.stringify({ userId, status }) }),
};
