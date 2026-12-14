import { useEffect, useState } from 'react';
import { api } from '../services/api';
export default function useFetch(path, fallback = [], auth = false) {
  const [data, setData] = useState(fallback);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [tick, setTick] = useState(0);
  useEffect(() => {
    let live = true; setLoading(true);
    api(path, { auth }).then((d) => live && (setData(d), setError(''))).catch((e) => live && setError(e.message)).finally(() => live && setLoading(false));
    return () => { live = false; };
  }, [path, tick]);
  return { data, loading, error, reload: () => setTick((t) => t + 1) };
}
