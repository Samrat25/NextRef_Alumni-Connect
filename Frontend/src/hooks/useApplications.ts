import { useState, useCallback } from 'react';
import { applicationAPI } from '@/lib/api';

export function useApplications() {
  const [applications, setApplications] = useState<any[]>([]);
  const [opportunityApplications, setOpportunityApplications] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Student: Get my applications
  const fetchMyApplications = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await applicationAPI.getMyApplications();
      setApplications(response.data || []);
      return response.data;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Student: Apply for opportunity
  const apply = useCallback(async (opportunityId: string, coverLetter?: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await applicationAPI.apply(opportunityId, coverLetter);
      await fetchMyApplications(); // Refresh list
      return response.data;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [fetchMyApplications]);

  // Student: Get application details
  const getDetails = useCallback(async (applicationId: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await applicationAPI.getApplicationDetails(applicationId);
      return response.data;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Alumni: View applications for an opportunity
  const fetchOpportunityApplications = useCallback(async (opportunityId: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await applicationAPI.viewApplications(opportunityId);
      setOpportunityApplications(response.data || []);
      return response.data;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Alumni: View student profile
  const viewStudentProfile = useCallback(async (studentId: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await applicationAPI.viewStudentProfile(studentId);
      return response.data;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Alumni: Shortlist application
  const shortlist = useCallback(async (applicationId: string, opportunityId: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await applicationAPI.shortlist(applicationId);
      await fetchOpportunityApplications(opportunityId); // Refresh list
      return response.data;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [fetchOpportunityApplications]);

  // Alumni: Refer application
  const refer = useCallback(async (applicationId: string, opportunityId: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await applicationAPI.refer(applicationId);
      await fetchOpportunityApplications(opportunityId); // Refresh list
      return response.data;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [fetchOpportunityApplications]);

  // Alumni: Reject application
  const reject = useCallback(async (applicationId: string, opportunityId: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await applicationAPI.reject(applicationId);
      await fetchOpportunityApplications(opportunityId); // Refresh list
      return response.data;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [fetchOpportunityApplications]);

  return {
    applications,
    opportunityApplications,
    isLoading,
    error,
    // Student methods
    fetchMyApplications,
    apply,
    getDetails,
    // Alumni methods
    fetchOpportunityApplications,
    viewStudentProfile,
    shortlist,
    refer,
    reject,
  };
}
