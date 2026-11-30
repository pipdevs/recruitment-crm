import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

interface PlanLimits {
  plan: string;
  isPro: boolean;
  candidates: { current: number; max: number; reached: boolean };
  jobs: { current: number; max: number; reached: boolean };
  members: { current: number; max: number; reached: boolean };
  canAccessPlacements: boolean;
  canAccessContacts: boolean;
  loading: boolean;
}

const FREE_LIMITS = {
  candidates: 25,
  jobs: 3,
};

// Mirrors public.seat_limit(plan) in the database, which is the real limit.
const SEAT_LIMITS: Record<string, number> = { free: 1, pro: 5, growth: 15 };

export function usePlanLimits(): PlanLimits {
  const auth = useAuth();
  const organisation = auth?.organisation;
  const [counts, setCounts] = useState({ candidates: 0, jobs: 0, members: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (organisation) {
      loadCounts();
    } else {
      setLoading(false);
    }
  }, [organisation]);

  const loadCounts = async () => {
    try {
      const [candidatesRes, jobsRes, membersRes, invitesRes] = await Promise.all([
        supabase.from('candidates').select('id', { count: 'exact', head: true }),
        supabase.from('jobs').select('id', { count: 'exact', head: true }).eq('status', 'Open'),
        supabase.from('profiles').select('id', { count: 'exact', head: true }),
        // A pending invite holds a seat, same as in the database check.
        supabase.from('invites').select('id', { count: 'exact', head: true })
          .eq('accepted', false)
          .gt('expires_at', new Date().toISOString()),
      ]);
      setCounts({
        candidates: candidatesRes.count ?? 0,
        jobs: jobsRes.count ?? 0,
        members: (membersRes.count ?? 0) + (invitesRes.count ?? 0),
      });
    } catch (err) {
      console.error('Failed to load plan limits:', err);
    } finally {
      setLoading(false);
    }
  };

  const plan = organisation?.plan ?? 'free';
  const isPro = plan !== 'free';
  const seatLimit = SEAT_LIMITS[plan];
  if (seatLimit === undefined) throw new Error(`Unknown plan ${plan}`);

  return {
    plan,
    isPro,
    candidates: {
      current: counts.candidates,
      max: FREE_LIMITS.candidates,
      reached: !isPro && counts.candidates >= FREE_LIMITS.candidates,
    },
    jobs: {
      current: counts.jobs,
      max: FREE_LIMITS.jobs,
      reached: !isPro && counts.jobs >= FREE_LIMITS.jobs,
    },
    members: {
      current: counts.members,
      max: seatLimit,
      reached: counts.members >= seatLimit,
    },
    canAccessPlacements: isPro,
    canAccessContacts: true,
    loading,
  };
}