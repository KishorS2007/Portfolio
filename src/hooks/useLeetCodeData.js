import { useState, useEffect } from 'react';

const USERNAME = 'kishor-s';
const BASE_URL = 'https://alfa-leetcode-api.onrender.com';
const CACHE_KEY = `leetcode_data_${USERNAME}_v5`;
const CACHE_TTL = 3600000; // 1 hour in milliseconds

const FALLBACK_DATA = {
  profile: {
    solvedProblem: 730,
    easySolved: 273,
    mediumSolved: 416,
    hardSolved: 41,
    ranking: 180000
  },
  contest: {
    contestRating: 1500,
    contestGlobalRanking: 180000,
    contestAttend: 15
  },
  calendar: {
    submissionCalendar: "{}"
  },
  skills: {
    tagProblemCounts: {
      advanced: [{ tagName: "Dynamic Programming", problemsSolved: 50 }, { tagName: "Backtracking", problemsSolved: 30 }],
      intermediate: [{ tagName: "Tree", problemsSolved: 70 }, { tagName: "Graph", problemsSolved: 40 }],
      fundamental: [{ tagName: "Array", problemsSolved: 150 }, { tagName: "String", problemsSolved: 100 }]
    }
  },
  languages: [
    { languageName: "Java", problemsSolved: 650 },
    { languageName: "C++", problemsSolved: 50 },
    { languageName: "Python", problemsSolved: 30 }
  ]
};

// Global cache for the fetch promise to prevent React Strict Mode from firing duplicate requests
let globalFetchPromise = null;
let globalFetchTime = 0;

export function useLeetCodeData() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    async function executeFetch() {
      // 1. Check LocalStorage Cache
      const cached = localStorage.getItem(CACHE_KEY);
      if (cached) {
        try {
          const { timestamp, payload } = JSON.parse(cached);
          if (Date.now() - timestamp < CACHE_TTL) {
            return payload;
          }
        } catch (e) {
          // ignore cache parse error
        }
      }

      // 2. Fetch Live Data Sequentially
      const fetchJSON = async (endpoint) => {
        const res = await fetch(`${BASE_URL}/${USERNAME}/${endpoint}`);
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        const json = await res.json();
        if (json.errors) throw new Error('API returned errors');
        return json;
      };

      // Fetch sequentially without artificial delay to avoid 429 but keep it fast
      const profile = await fetchJSON('solved');
      const contest = await fetchJSON('contest');
      const calendar = await fetchJSON('calendar');
      const skills = await fetchJSON('skill');
      const languages = await fetchJSON('language');

      const payload = { profile, contest, calendar, skills, languages };

      // 3. Save to LocalStorage
      localStorage.setItem(CACHE_KEY, JSON.stringify({ timestamp: Date.now(), payload }));
      
      return payload;
    }

    async function loadData() {
      try {
        // Use global promise cache to avoid React Strict Mode double-fetching
        if (!globalFetchPromise || (Date.now() - globalFetchTime > CACHE_TTL)) {
          globalFetchTime = Date.now();
          globalFetchPromise = executeFetch();
        }

        const payload = await globalFetchPromise;
        
        if (isMounted) {
          setData(payload);
        }
      } catch (err) {
        console.error("LeetCode API Error:", err);
        // Clear global promise so next reload tries again
        globalFetchPromise = null; 
        
        if (isMounted) {
          // Try stale cache first
          const cached = localStorage.getItem(CACHE_KEY);
          if (cached) {
            try {
              setData(JSON.parse(cached).payload);
            } catch (e) {
              setData(FALLBACK_DATA);
            }
          } else {
            setData(FALLBACK_DATA);
          }
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadData();

    return () => {
      isMounted = false;
    };
  }, []);

  return { data, loading, error };
}
