// frontend/src/hooks/useFetch.js

import { useState, useEffect, useCallback } from 'react';
import api from '../api/axios';

export default function useFetch(url) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchData = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const { data } = await api.get(url);
            setData(data);
        } catch (err) {
            setError(err.response?.data?.message || 'Ошибка загрузки');
        } finally {
            setLoading(false);
        }
    }, [url]);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    return { data, loading, error, refetch: fetchData };
}
