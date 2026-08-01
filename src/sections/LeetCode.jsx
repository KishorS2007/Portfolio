import { useRef, useEffect, useState } from 'react';
import { motion, useInView, animate } from 'framer-motion';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar, BarChart, Bar, XAxis, YAxis } from 'recharts';
import { useLeetCodeData } from '../hooks/useLeetCodeData';
import { Flame, Zap, Target, Trophy, Globe, Code, AlertCircle } from 'lucide-react';

// --- Animated Counter ---
function AnimatedCounter({ value, duration = 2 }) {
  const [count, setCount] = useState(0);
  const safeValue = typeof value === 'number' && !isNaN(value) ? value : parseInt(value) || 0;

  useEffect(() => {
    const controls = animate(0, safeValue, {
      duration,
      ease: 'easeOut',
      onUpdate(v) {
        setCount(Math.floor(v));
      },
    });
    return () => controls.stop();
  }, [safeValue, duration]);

  return <span>{count}</span>;
}

// --- Heatmap Helper ---
function HeatmapCell({ count, date }) {
  const alpha =
    count === 0 ? 0.04
    : count <= 1 ? 0.25
    : count <= 3 ? 0.5
    : count <= 5 ? 0.75
    : 1;
  return (
    <div
      className="w-3 h-3 rounded-sm transition-all hover:scale-125"
      title={date ? `${date}: ${count} submission${count === 1 ? '' : 's'}` : `${count} submissions`}
      style={{
        background: count === 0 ? 'rgba(255,255,255,0.04)' : `rgba(16,185,129,${alpha})`,
      }}
    />
  );
}

// --- Data Processors ---
function processCalendar(submissionCalendar) {
  let submissions = submissionCalendar;
  if (typeof submissions === 'string') {
    try {
      submissions = JSON.parse(submissions);
    } catch (e) {
      submissions = {};
    }
  }

  const countsByDate = {};
  if (submissions) {
    Object.keys(submissions).forEach((timestamp) => {
      const date = new Date(parseInt(timestamp) * 1000);
      const dateStr = date.toISOString().split('T')[0];
      countsByDate[dateStr] = submissions[timestamp];
    });
  }

  const data = [];
  const now = new Date();
  let maxStreak = 0;
  let tempStreak = 0;

  // Generate last 365 days (oldest -> newest), used for both heatmap + maxStreak
  for (let i = 364; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split('T')[0];
    const count = countsByDate[dateStr] || 0;

    data.push({ date: dateStr, count });

    if (count > 0) {
      tempStreak++;
      if (tempStreak > maxStreak) maxStreak = tempStreak;
    } else {
      tempStreak = 0;
    }
  }

  // Calculate current streak walking backwards from today.
  // Today (i=0) is allowed to be empty (you may not have solved anything *yet* today)
  // without breaking the streak, but any earlier empty day ends it.
  let currentStreak = 0;
  for (let i = 0; i < 365; i++) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split('T')[0];
    const count = countsByDate[dateStr] || 0;

    if (count > 0) {
      currentStreak++;
    } else if (i === 0) {
      // today has no submissions yet — skip without breaking, don't count it either
      continue;
    } else {
      break;
    }
  }

  return { heatmap: data, currentStreak, maxStreak };
}

function processSkills(skillStats) {
  const tags = skillStats?.data?.matchedUser?.tagProblemCounts || skillStats?.tagProblemCounts || skillStats?.data || skillStats;
  if (!tags) return [];
  const allTags = [...(tags.advanced || []), ...(tags.intermediate || []), ...(tags.fundamental || [])];
  if (allTags.length === 0) return [];
  // Sort a copy by solved count, take top 12
  const sorted = [...allTags].sort((a, b) => (b.problemsSolved || 0) - (a.problemsSolved || 0));
  const maxSolved = sorted[0]?.problemsSolved || 1;
  return sorted.slice(0, 12).map((t) => ({
    subject: t.tagName || 'Unknown',
    A: t.problemsSolved || 0,
    fullMark: maxSolved,
  }));
}

function processLanguages(langStats) {
  const langs = langStats?.matchedUser?.languageProblemCount || langStats?.languageProblemCount || langStats?.language || (Array.isArray(langStats) ? langStats : []);
  if (!langs || !Array.isArray(langs)) return [];
  return [...langs]
    .sort((a, b) => (b.problemsSolved || 0) - (a.problemsSolved || 0))
    .slice(0, 3)
    .map((l) => ({
      name: l.languageName || 'Unknown',
      value: l.problemsSolved || 0,
    }));
}

export default function LeetCode() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const { data, loading, error } = useLeetCodeData();

  // Helper to render the inner content
  const renderContent = () => {
    if (loading) {
      return (
        <div className="flex justify-center items-center h-64">
          <div className="animate-pulse flex flex-col items-center">
            <div className="w-12 h-12 border-4 border-green-500/30 border-t-green-500 rounded-full animate-spin mb-4"></div>
            <p className="text-slate-400 font-mono text-sm">Syncing Live LeetCode Data...</p>
          </div>
        </div>
      );
    }

    if (error || !data?.profile) {
      return (
        <div className="flex justify-center items-center h-64">
          <div className="glass p-8 rounded-2xl flex flex-col items-center text-center max-w-md border border-red-500/20">
            <AlertCircle className="text-red-400 mb-4" size={40} />
            <h3 className="text-white text-xl font-bold mb-2">Data Sync Failed</h3>
            <p className="text-slate-400 text-sm">{error || 'Could not connect to LeetCode API. Please try again later.'}</p>
          </div>
        </div>
      );
    }

    const { profile, contest, calendar, skills, languages } = data;

    // Process Data
    const { heatmap, currentStreak, maxStreak } = processCalendar(calendar?.submissionCalendar);
    const radarData = processSkills(skills);
    const langData = processLanguages(languages);

    const DIFFICULTY_DATA = [
      { name: 'Easy', value: profile.easySolved || 0, color: '#00b8a3' },
      { name: 'Medium', value: profile.mediumSolved || 0, color: '#ffa116' },
      { name: 'Hard', value: profile.hardSolved || 0, color: '#ff375f' },
    ];

    const totalSolved = profile.solvedProblem || profile.totalSolved || 0;

    const weeks = [];
    for (let i = 0; i < heatmap.length; i += 7) {
      weeks.push(heatmap.slice(i, i + 7));
    }

    const LANG_COLORS = ['#f97316', '#3b82f6', '#fbbf24'];

    return (
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="flex items-center justify-center gap-2 text-xs font-mono text-green-400 tracking-widest uppercase mb-3">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" /> Live API Sync Active
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-black mb-3">
            Analytics <span className="gradient-text">Dashboard</span>
          </h2>
          <p className="text-slate-500 max-w-lg mx-auto">
            Real-time algorithmic progression and contest statistics fetched directly from LeetCode.
          </p>
        </motion.div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
        >
          {[
            { label: 'Total Solved', value: totalSolved, suffix: '', icon: <Target size={18} />, color: '#10b981' },
            { label: 'Contest Rating', value: Math.round(contest?.contestRating || 0), suffix: '', icon: <Trophy size={18} />, color: '#fbbf24' },
            { label: 'Global Rank', value: contest?.contestGlobalRanking || profile.ranking, suffix: '', icon: <Globe size={18} />, color: '#3b82f6' },
            { label: 'Current Streak', value: currentStreak, suffix: ' Days', icon: <Flame size={18} />, color: '#f97316' },
          ].map(({ label, value, suffix, icon, color }) => (
            <motion.div
              key={label}
              className="glass glass-hover rounded-xl p-5 text-center"
              style={{ border: `1px solid ${color}25` }}
              whileHover={{ y: -4, boxShadow: `0 15px 40px ${color}20` }}
            >
              <div className="flex justify-center mb-2" style={{ color }}>{icon}</div>
              <div className="font-display font-black text-2xl text-white mb-1">
                <AnimatedCounter value={value} />{suffix}
              </div>
              <div className="text-slate-500 text-xs">{label}</div>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6 mb-6">
          {/* Difficulty Breakdown */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="glass rounded-2xl p-6"
            style={{ border: '1px solid rgba(255,255,255,0.07)' }}
          >
            <h3 className="font-display font-semibold text-white mb-4">Difficulty</h3>
            <div className="relative h-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={DIFFICULTY_DATA}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {DIFFICULTY_DATA.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value, name) => [`${value} solved`, name]}
                    contentStyle={{ background: '#0d0d1a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff' }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <div className="font-display font-black text-2xl text-white">
                  <AnimatedCounter value={totalSolved} />
                </div>
                <div className="text-slate-500 text-xs">Solved</div>
              </div>
            </div>
            <div className="flex flex-col gap-3 mt-4">
              {DIFFICULTY_DATA.map(({ name, value, color }) => (
                <div key={name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ background: color }} />
                    <span className="text-slate-400 text-sm">{name}</span>
                  </div>
                  <span className="font-semibold text-white text-sm"><AnimatedCounter value={value} duration={1.5} /></span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Activity Heatmap */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.3 }}
            className="lg:col-span-2 glass rounded-2xl p-6 flex flex-col"
            style={{ border: '1px solid rgba(255,255,255,0.07)' }}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-semibold text-white">Submission Activity</h3>
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <span>Less</span>
                {[0, 1, 3, 5, 8].map((c) => <HeatmapCell key={c} count={c} />)}
                <span>More</span>
              </div>
            </div>

            <div className="heatmap-scroll flex-1 flex items-center">
              <div className="flex gap-1" style={{ width: 'max-content' }}>
                {weeks.map((week, wi) => (
                  <div key={wi} className="flex flex-col gap-1">
                    {week.map((day) => (
                      <HeatmapCell key={day.date} count={day.count} date={day.date} />
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="glass p-4 rounded-xl border border-orange-500/20 bg-orange-500/5 text-center">
                <div className="text-orange-400 text-xl font-black mb-1"><AnimatedCounter value={maxStreak} /> Days</div>
                <div className="text-slate-500 text-xs uppercase tracking-wider">Longest Streak</div>
              </div>
              <div className="glass p-4 rounded-xl border border-blue-500/20 bg-blue-500/5 text-center">
                <div className="text-blue-400 text-xl font-black mb-1">
                  <AnimatedCounter value={contest?.contestAttend || contest?.attendedContestsCount || 0} />
                </div>
                <div className="text-slate-500 text-xs uppercase tracking-wider">Contests Attended</div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Top Skills Radar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4 }}
            className="glass rounded-2xl p-6"
            style={{ border: '1px solid rgba(255,255,255,0.07)' }}
          >
            <h3 className="font-display font-semibold text-white mb-2 flex items-center gap-2">
              <Zap size={18} className="text-purple-400" /> Top Skills
            </h3>
            <div className="h-64">
              {radarData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                    <PolarGrid stroke="rgba(255,255,255,0.1)" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 10 }} />
                    <Radar name="Solved" dataKey="A" stroke="#a855f7" fill="#a855f7" fillOpacity={0.4} />
                    <Tooltip
                      formatter={(value) => [`${value} solved`, 'Problems']}
                      contentStyle={{ background: '#0d0d1a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex items-center justify-center text-slate-500 text-sm">No skill data available</div>
              )}
            </div>
          </motion.div>

          {/* Languages Bar Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5 }}
            className="glass rounded-2xl p-6"
            style={{ border: '1px solid rgba(255,255,255,0.07)' }}
          >
            <h3 className="font-display font-semibold text-white mb-2 flex items-center gap-2">
              <Code size={18} className="text-emerald-400" /> Languages
            </h3>
            <div className="h-64 mt-4">
              {langData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={langData} layout="vertical" margin={{ top: 0, right: 30, left: 20, bottom: 0 }}>
                    <XAxis type="number" hide />
                    <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fill: '#fff', fontSize: 14, fontWeight: 600 }} width={80} />
                    <Tooltip
                      formatter={(value) => [`${value} solved`, 'Problems']}
                      cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                      contentStyle={{ background: '#0d0d1a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                    />
                    <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={24}>
                      {langData.map((entry, index) => (
                        <Cell key={entry.name} fill={LANG_COLORS[index % LANG_COLORS.length]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex items-center justify-center text-slate-500 text-sm">No language data available</div>
              )}
            </div>
          </motion.div>
        </div>

        {/* LeetCode Profile Link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="mt-10 text-center"
        >
          <a
            href="https://leetcode.com/u/kishor-s/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-full font-semibold text-sm transition-all duration-300 text-yellow-400 group"
            style={{
              border: '1px solid rgba(251,191,36,0.3)',
              background: 'rgba(251,191,36,0.05)',
            }}
          >
            <Trophy className="group-hover:scale-110 transition-transform" size={18} />
            View Full LeetCode Profile
          </a>
        </motion.div>
      </div>
    );
  };

  return (
    <section
      id="leetcode"
      ref={ref}
      className="relative py-28 md:py-32 overflow-hidden min-h-[50vh]"
      style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(16,185,129,0.04) 0%, transparent 60%)' }}
    >
      {renderContent()}
    </section>
  );
}