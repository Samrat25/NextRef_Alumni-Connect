// API Service Layer - Connects Frontend to Backend
const API_BASE_URL = import.meta.env.VITE_API_URL || '/api/v1';

// Helper function for API calls
async function apiCall<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const token = localStorage.getItem('token');
  
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
    credentials: 'include',
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'API request failed');
  }

  return data;
}

// For file uploads
async function apiUpload<T>(
  endpoint: string,
  formData: FormData
): Promise<T> {
  const token = localStorage.getItem('token');
  
  const headers: HeadersInit = {
    ...(token && { Authorization: `Bearer ${token}` }),
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    method: 'POST',
    headers,
    body: formData,
    credentials: 'include',
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Upload failed');
  }

  return data;
}

// ============ Auth Types ============
export interface AuthResponse {
  success: boolean;
  message: string;
  token?: string;
  user?: any;
}

export interface StudentSignupData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  collegeName: string;
}

export interface AlumniSignupData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  collegeName: string;
  company?: string;
  jobTitle?: string;
}

export interface LoginData {
  email: string;
  password: string;
}

// ============ Student Auth API ============
export const studentAuthAPI = {
  signup: (data: StudentSignupData) =>
    apiCall<AuthResponse>('/student/signup', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  login: (data: LoginData) =>
    apiCall<AuthResponse>('/student/login', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
};

// ============ Alumni Auth API ============
export const alumniAuthAPI = {
  signup: (data: AlumniSignupData) =>
    apiCall<AuthResponse>('/alumni/signup', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  login: (data: LoginData) =>
    apiCall<AuthResponse>('/alumni/login', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
};


// ============ Profile Types ============
export interface StudentProfile {
  branch?: string;
  graduationYear?: number;
  skills?: string[];
  projects?: Array<{
    title: string;
    description: string;
    link?: string;
  }>;
  certifications?: string[];
  preferredRoles?: string[];
}

export interface AlumniProfile {
  company?: string;
  jobTitle?: string;
  linkedIn?: string;
  yearsOfExperience?: number;
  expertise?: string[];
}

// ============ Student Profile API ============
export const studentProfileAPI = {
  getProfile: () =>
    apiCall<{ success: boolean; data: any }>('/student/profile'),

  updateProfile: (data: StudentProfile) =>
    apiCall<{ success: boolean; data: any }>('/student/profile', {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  getProfileStatus: () =>
    apiCall<{ success: boolean; data: any }>('/student/profile/status'),
};

// ============ Alumni Profile API ============
export const alumniProfileAPI = {
  getProfile: () =>
    apiCall<{ success: boolean; data: any }>('/alumni/profile'),

  updateProfile: (data: AlumniProfile) =>
    apiCall<{ success: boolean; data: any }>('/alumni/profile', {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
};

// ============ Resume API ============
export const resumeAPI = {
  upload: (file: File) => {
    const formData = new FormData();
    formData.append('resume', file);
    return apiUpload<{ success: boolean; data: any }>('/student/resume/upload', formData);
  },

  update: (file: File) => {
    const formData = new FormData();
    formData.append('resume', file);
    return apiUpload<{ success: boolean; data: any }>('/student/resume/update', formData);
  },

  get: () =>
    apiCall<{ success: boolean; data: any }>('/student/resume'),

  delete: () =>
    apiCall<{ success: boolean; message: string }>('/student/resume', {
      method: 'DELETE',
    }),
};

// ============ Opportunity Types ============
export interface OpportunityData {
  title: string;
  company: string;
  location: string;
  type: 'full-time' | 'part-time' | 'internship' | 'contract';
  description: string;
  requirements?: string[];
  deadline?: string;
}

// ============ Opportunity API ============
export const opportunityAPI = {
  create: (data: OpportunityData) =>
    apiCall<{ success: boolean; data: any }>('/opportunities/create', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  getAll: () =>
    apiCall<{ success: boolean; data: any[] }>('/opportunities'),

  getMine: () =>
    apiCall<{ success: boolean; data: any[] }>('/my-opportunities'),

  update: (opportunityId: string, data: Partial<OpportunityData>) =>
    apiCall<{ success: boolean; data: any }>(`/opportunities/${opportunityId}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  delete: (opportunityId: string) =>
    apiCall<{ success: boolean; message: string }>(`/opportunities/${opportunityId}`, {
      method: 'DELETE',
    }),
};

// ============ Application API ============
export const applicationAPI = {
  // Student endpoints
  apply: (opportunityId: string, coverLetter?: string) =>
    apiCall<{ success: boolean; data: any }>('/apply', {
      method: 'POST',
      body: JSON.stringify({ opportunityId, coverLetter }),
    }),

  getMyApplications: () =>
    apiCall<{ success: boolean; data: any[] }>('/my-applications'),

  getApplicationDetails: (applicationId: string) =>
    apiCall<{ success: boolean; data: any }>(`/my-applications/${applicationId}`),

  // Alumni endpoints
  viewApplications: (opportunityId: string) =>
    apiCall<{ success: boolean; data: any[] }>(`/applications/${opportunityId}`),

  viewStudentProfile: (studentId: string) =>
    apiCall<{ success: boolean; data: any }>(`/applications/student/${studentId}`),

  shortlist: (applicationId: string) =>
    apiCall<{ success: boolean; data: any }>(`/applications/${applicationId}/shortlist`, {
      method: 'POST',
    }),

  refer: (applicationId: string) =>
    apiCall<{ success: boolean; data: any }>(`/applications/${applicationId}/refer`, {
      method: 'POST',
    }),

  reject: (applicationId: string) =>
    apiCall<{ success: boolean; data: any }>(`/applications/${applicationId}/reject`, {
      method: 'POST',
    }),
};

// ============ Auth Helper Functions ============
export const authHelpers = {
  setToken: (token: string) => {
    localStorage.setItem('token', token);
  },

  getToken: () => {
    return localStorage.getItem('token');
  },

  removeToken: () => {
    localStorage.removeItem('token');
  },

  setUser: (user: any) => {
    localStorage.setItem('user', JSON.stringify(user));
  },

  getUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },

  removeUser: () => {
    localStorage.removeItem('user');
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  isAuthenticated: () => {
    return !!localStorage.getItem('token');
  },
};

// ============ API Health Check ============
export const healthCheck = async (): Promise<boolean> => {
  try {
    const response = await fetch(API_BASE_URL.replace('/api/v1', ''));
    return response.ok;
  } catch {
    return false;
  }
};

export default {
  studentAuth: studentAuthAPI,
  alumniAuth: alumniAuthAPI,
  studentProfile: studentProfileAPI,
  alumniProfile: alumniProfileAPI,
  resume: resumeAPI,
  opportunity: opportunityAPI,
  application: applicationAPI,
  auth: authHelpers,
  healthCheck,
};
