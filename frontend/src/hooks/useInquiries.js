import { useState, useEffect, useCallback } from 'react';
import { inquiriesService } from '../services/inquiries.service';

export function useInquiries() {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchInquiries = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await inquiriesService.getAll();
      setInquiries(data);
    } catch (err) {
      setError(err.response?.data?.error?.message || err.message || 'Failed to load inquiries');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchInquiries();
  }, [fetchInquiries]);

  return { inquiries, loading, error, refetch: fetchInquiries };
}
