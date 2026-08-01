import { useState, useEffect } from 'react';

const USERNAME = 'kishor-s';
const BASE_URL = 'https://alfa-leetcode-api.onrender.com';
const CACHE_KEY = `leetcode_data_${USERNAME}_v3`;
const CACHE_TTL = 3600000; // 1 hour in milliseconds

export function useLeetCodeData() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        // 1. Check Cache
        const cached = localStorage.getItem(CACHE_KEY);
        if (cached) {
          const { timestamp, payload } = JSON.parse(cached);
          if (Date.now() - timestamp < CACHE_TTL) {
            setData(payload);
            setLoading(false);
            return;
          }
        }

        // 2. Fetch Data from Alfa LeetCode API
        // This public API provides comprehensive LeetCode stats
        const endpoints = [
          fetch(`${BASE_URL}/${USERNAME}/solved`).then(r => r.json()),
          fetch(`${BASE_URL}/${USERNAME}/contest`).then(r => r.json()),
          fetch(`${BASE_URL}/${USERNAME}/calendar`).then(r => r.json()),
          fetch(`${BASE_URL}/${USERNAME}/skill`).then(r => r.json()),
          fetch(`${BASE_URL}/${USERNAME}/language`).then(r => r.json())
        ];

        const [profileRes, contestRes, calendarRes, skillsRes, langRes] = await Promise.allSettled(endpoints);

        const payload = {
          profile: profileRes.status === 'fulfilled' && !profileRes.value.errors ? profileRes.value : null,
          contest: contestRes.status === 'fulfilled' && !contestRes.value.errors ? contestRes.value : null,
          calendar: calendarRes.status === 'fulfilled' && !calendarRes.value.errors ? calendarRes.value : null,
          skills: skillsRes.status === 'fulfilled' && !skillsRes.value.errors ? skillsRes.value : null,
          languages: langRes.status === 'fulfilled' && !langRes.value.errors ? langRes.value : null,
        };

        // Validate that we actually got some data
        if (!payload.profile || payload.profile.errors) {
          throw new Error('Failed to fetch primary profile data');
        }

        // 3. Cache and Set
        localStorage.setItem(CACHE_KEY, JSON.stringify({ timestamp: Date.now(), payload }));
        setData(payload);
      } catch (err) {
        console.error("Error fetching LeetCode data:", err);
        setError("Failed to load live analytics.");
        
        // Fallback to cache if available even if expired, just so we have something to show
        const cached = localStorage.getItem(CACHE_KEY);
        if (cached) {
          setData(JSON.parse(cached).payload);
          setError(null); // Clear error if we have stale data
        }
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  return { data, loading, error };
}
