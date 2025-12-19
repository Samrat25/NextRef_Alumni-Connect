import { useState, useCallback } from 'react';
import { 
  studentProfileAPI, 
  alumniProfileAPI, 
  resumeAPI,
  StudentProfile,
  AlumniProfile 
} from '@/lib/api';

export function useStudentProfile() {
  const [profile, setProfile] = useState<any>(null);
  const [profileStatus, setProfileStatus] = useState<any>(null);
  const [resume, setResume] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchProfile = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await studentProfileAPI.getProfile();
      setProfile(response.data);
      return response.data;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const updateProfile = useCallback(async (data: StudentProfile) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await studentProfileAPI.updateProfile(data);
      setProfile(response.data);
      return response.data;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const fetchProfileStatus = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await studentProfileAPI.getProfileStatus();
      setProfileStatus(response.data);
      return response.data;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const fetchResume = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await resumeAPI.get();
      setResume(response.data);
      return response.data;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const uploadResume = useCallback(async (file: File) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await resumeAPI.upload(file);
      setResume(response.data);
      return response.data;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const updateResume = useCallback(async (file: File) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await resumeAPI.update(file);
      setResume(response.data);
      return response.data;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const deleteResume = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      await resumeAPI.delete();
      setResume(null);
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    profile,
    profileStatus,
    resume,
    isLoading,
    error,
    fetchProfile,
    updateProfile,
    fetchProfileStatus,
    fetchResume,
    uploadResume,
    updateResume,
    deleteResume,
  };
}

export function useAlumniProfile() {
  const [profile, setProfile] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchProfile = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await alumniProfileAPI.getProfile();
      setProfile(response.data);
      return response.data;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const updateProfile = useCallback(async (data: AlumniProfile) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await alumniProfileAPI.updateProfile(data);
      setProfile(response.data);
      return response.data;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    profile,
    isLoading,
    error,
    fetchProfile,
    updateProfile,
  };
}
