import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';
import { generateMockWod, mockHistory, mockBaseline, mockUser } from '../api/mock';

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [user, setUser] = useState(mockUser);
  const [readiness, setReadiness] = useState({
    sleep: 4, energy: 4, motivation: 4, soreness: 2,
    wearable: { hrv: 62, restingHr: 52, sleepMinutes: 430 },
  });
  const [history, setHistory] = useState(mockHistory);
  const [todayWod, setTodayWod] = useState(null);
  const [results, setResults] = useState({});

  const generateToday = useCallback(() => {
    const wod = generateMockWod({ user, history, readiness, baseline: mockBaseline });
    setTodayWod(wod);
    return wod;
  }, [user, history, readiness]);

  const recordResult = useCallback((wodId, payload) => {
    setResults(prev => ({ ...prev, [wodId]: payload }));
  }, []);

  const value = useMemo(() => ({
    user, setUser,
    readiness, setReadiness,
    history, setHistory,
    todayWod, setTodayWod,
    results, recordResult,
    generateToday,
  }), [user, readiness, history, todayWod, results, generateToday, recordResult]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}
