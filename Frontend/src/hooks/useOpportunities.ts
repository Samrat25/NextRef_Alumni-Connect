import { useState, useCallback } from 'react';
import { opportunityAPI, OpportunityData } from '@/lib/api';

export function useOpportunities() {
  const [opportunities, setOpportunities] = useState<any[]>([]);
  const [myOpportunities, setMyOpportunities] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchAll = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await opportunityAPI.getAll();
      setOpportunities(response.data || []);
      return response.data;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const fetchMine = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await opportunityAPI.getMine();
      setMyOpportunities(response.data || []);
      return response.data;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const create = useCallback(async (data: OpportunityData) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await opportunityAPI.create(data);
      await fetchMine(); // Refresh list
      return response.data;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [fetchMine]);

  const update = useCallback(async (id: string, data: Partial<OpportunityData>) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await opportunityAPI.update(id, data);
      await fetchMine(); // Refresh list
      return response.data;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [fetchMine]);

  const remove = useCallback(async (id: string) => {
    setIsLoading(true);
    setError(null);
    try {
      await opportunityAPI.delete(id);
      await fetchMine(); // Refresh list
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [fetchMine]);

  return {
    opportunities,
    myOpportunities,
    isLoading,
    error,
    fetchAll,
    fetchMine,
    create,
    update,
    remove,
  };
}
