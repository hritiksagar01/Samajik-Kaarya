import { useState, useEffect, useCallback } from 'react';
import { fetchContent, getCachedContent } from '../lib/api';
import { DEFAULT_CONTENT } from '../data/defaultContent';

export function useContent() {
  const [content, setContent] = useState(() => getCachedContent() || DEFAULT_CONTENT);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const reload = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchContent();
      setContent(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetchContent()
      .then((data) => {
        if (active) setContent(data);
      })
      .catch((err) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return { content, setContent, loading, error, reload };
}
