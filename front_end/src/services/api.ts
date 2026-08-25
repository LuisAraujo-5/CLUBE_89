const API_BASE = 'http://localhost:3333/api';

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

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || 'Erro na comunicação com a API');
  }

  return data;
}

export const api = {
  // Auth
  login: (email: string, password: string) => fetchApi('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
  getMe: () => fetchApi('/auth/me'),

  // Courses
  getCourses: (userId?: string) => fetchApi(`/courses${userId ? `?userId=${userId}` : ''}`),
  getMyCourses: (userId: string) => fetchApi(`/my-courses?userId=${userId}`),
  getCourseDetails: (courseId: string, userId?: string) => fetchApi(`/courses/${courseId}${userId ? `?userId=${userId}` : ''}`),

  // Progress
  toggleProgress: (userId: string, lessonId: string) => fetchApi('/lessons/progress', { method: 'POST', body: JSON.stringify({ userId, lessonId }) }),

  // Checkout Stone
  processCheckout: (userId: string, courseId: string, paymentMethod: string) => fetchApi('/checkout/pay', { method: 'POST', body: JSON.stringify({ userId, courseId, paymentMethod }) }),
  triggerStoneWebhook: (stoneTransactionId: string) => fetchApi('/webhooks/stone', { method: 'POST', body: JSON.stringify({ stoneTransactionId, event: 'transaction.paid', status: 'PAID' }) }),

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

  getSuperadminPayments: () => fetchApi('/superadmin/payments'),
  updatePaymentStatus: (purchaseId: string, status: string) => fetchApi('/superadmin/payments/status', { method: 'PATCH', body: JSON.stringify({ purchaseId, status }) }),

  deleteCourse: (courseId: string) => fetchApi(`/superadmin/courses/${courseId}`, { method: 'DELETE' }),
  deleteModule: (moduleId: string) => fetchApi(`/superadmin/modules/${moduleId}`, { method: 'DELETE' }),
  deleteLesson: (lessonId: string) => fetchApi(`/superadmin/lessons/${lessonId}`, { method: 'DELETE' }),

  getSuperadminEngagement: () => fetchApi('/superadmin/engagement'),
  getSuperadminAtRiskStudents: () => fetchApi('/superadmin/at-risk-students'),
  markAttendance: (userId: string, status: 'PRESENT' | 'ABSENT', createdById?: string) =>
    fetchApi('/admin/attendance', { method: 'POST', body: JSON.stringify({ userId, status, createdById }) }),
};
