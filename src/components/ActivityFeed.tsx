import { useState, useEffect } from 'react';
import { MessageSquare, CheckCircle2, ArrowRight, FileText, Loader2, Mail, ArrowDownLeft, ArrowUpRight } from 'lucide-react';
import { activitiesService, type EntityType } from '../services/activities';
import type { Json } from '../lib/database.types';
import { pipelineBadgeClass } from '../lib/enums';

interface Activity {
  id: string;
  activity_type: string;
  message: string;
  metadata?: Json | null;
  author?: { id: string; full_name: string } | null;
  occurred_at: string;
}

// Shape written by the email import (and later by live sync).
interface EmailMeta {
  direction: 'in' | 'out';
  from_name: string;
  from_email: string;
  to: string[];
  cc?: string[];
  body: string;
}

interface ActivityFeedProps {
  entityType: EntityType;
  entityId: string;
}

const PAGE_SIZE = 50;

const ACTIVITY_ICONS: Record<string, React.ReactNode> = {
  note: <MessageSquare className="w-4 h-4" />,
  email: <Mail className="w-4 h-4" />,
  status_changed: <ArrowRight className="w-4 h-4" />,
  stage_moved: <ArrowRight className="w-4 h-4" />,
  task_completed: <CheckCircle2 className="w-4 h-4" />,
  task_updated: <FileText className="w-4 h-4" />,
};

const ACTIVITY_COLORS: Record<string, string> = {
  note: 'text-blue-600 bg-blue-50',
  email: 'text-teal-600 bg-teal-50',
  status_changed: 'text-orange-600 bg-orange-50',
  stage_moved: 'text-purple-600 bg-purple-50',
  task_completed: 'text-green-600 bg-green-50',
  task_updated: 'text-gray-600 bg-gray-50',
};

export function ActivityFeed({ entityType, entityId }: ActivityFeedProps) {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(false);
  const [error, setError] = useState('');
  const [expanded, setExpanded] = useState<Set<string>>(new Set());

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError('');
    setActivities([]);
    setExpanded(new Set());
    activitiesService.getByEntity(entityType, entityId, 0, PAGE_SIZE)
      .then((page) => {
        if (cancelled) return;
        setActivities(page);
        setHasMore(page.length === PAGE_SIZE);
      })
      .catch((err) => {
        if (!cancelled) setError(err instanceof Error ? err.message : 'Failed to load activities');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => { cancelled = true; };
  }, [entityType, entityId]);

  const loadMore = async () => {
    setLoadingMore(true);
    try {
      const page = await activitiesService.getByEntity(entityType, entityId, activities.length, PAGE_SIZE);
      setActivities((prev) => [...prev, ...page]);
      setHasMore(page.length === PAGE_SIZE);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load activities');
    } finally {
      setLoadingMore(false);
    }
  };

  const toggle = (id: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;

    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-8">
        <Loader2 className="w-5 h-5 animate-spin text-gray-400" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
        <p className="text-sm text-red-600">{error}</p>
      </div>
    );
  }

  if (activities.length === 0) {
    return (
      <div className="text-center py-8">
        <MessageSquare className="w-8 h-8 text-gray-300 mx-auto mb-2" />
        <p className="text-sm text-gray-500">No activity yet</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {activities.map((activity) => {
        const colorClass = ACTIVITY_COLORS[activity.activity_type] || ACTIVITY_COLORS.task_updated;
        const icon = ACTIVITY_ICONS[activity.activity_type] || ACTIVITY_ICONS.task_updated;

        if (activity.activity_type === 'email') {
          const email = activity.metadata as unknown as EmailMeta;
          const isOpen = expanded.has(activity.id);
          return (
            <div key={activity.id} className="flex gap-3 pb-4 border-b border-gray-200 last:border-b-0">
              <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${colorClass}`}>
                {icon}
              </div>
              <div className="flex-1 min-w-0">
                <button type="button" onClick={() => toggle(activity.id)} className="w-full text-left">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-gray-900 flex items-center gap-1">
                        {email.direction === 'in'
                          ? <ArrowDownLeft className="w-3.5 h-3.5 text-teal-600" aria-label="Received" />
                          : <ArrowUpRight className="w-3.5 h-3.5 text-gray-400" aria-label="Sent" />}
                        <span className="truncate">{email.from_name}</span>
                      </p>
                      <p className="text-sm text-gray-700 mt-0.5 truncate">
                        {activity.message || '(no subject)'}
                      </p>
                    </div>
                    <p className="text-xs text-gray-500 flex-shrink-0 whitespace-nowrap">
                      {formatDate(activity.occurred_at)}
                    </p>
                  </div>
                </button>
                {isOpen && (
                  <div className="mt-2 p-3 bg-gray-50 rounded-lg border border-gray-100 text-xs text-gray-600 space-y-0.5">
                    <p><span className="text-gray-400">From:</span> {email.from_name} &lt;{email.from_email}&gt;</p>
                    <p><span className="text-gray-400">To:</span> {email.to.join(', ')}</p>
                    {email.cc && email.cc.length > 0 && (
                      <p><span className="text-gray-400">Cc:</span> {email.cc.join(', ')}</p>
                    )}
                    <p><span className="text-gray-400">Date:</span> {new Date(activity.occurred_at).toLocaleString()}</p>
                    <p className="pt-2 text-sm text-gray-700 whitespace-pre-wrap break-words">{email.body}</p>
                  </div>
                )}
              </div>
            </div>
          );
        }

        return (
          <div
            key={activity.id}
            className="flex gap-3 pb-4 border-b border-gray-200 last:border-b-0"
          >
            <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${colorClass}`}>
              {icon}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    {activity.author?.full_name || 'Unknown User'}
                  </p>
                  <p className="text-sm text-gray-700 mt-0.5">
                    {activity.message}
                  </p>
                </div>
                <p className="text-xs text-gray-500 flex-shrink-0 whitespace-nowrap">
                  {formatDate(activity.occurred_at)}
                </p>
              </div>

              {(() => {
                const meta = activity.metadata as Record<string, unknown> | null;
                if (!meta) return null;
                if (activity.activity_type === 'status_changed' || activity.activity_type === 'stage_moved') {
                  const from = String(meta.old_status ?? meta.old_stage);
                  const to = String(meta.new_status ?? meta.new_stage);
                  return (
                    <div className="mt-2 text-xs text-gray-600">
                      <span className={`inline-block px-2 py-1 rounded mr-2 ${pipelineBadgeClass(from)}`}>{from}</span>
                      <span className="inline-block">→</span>
                      <span className={`inline-block px-2 py-1 rounded ml-2 ${pipelineBadgeClass(to)}`}>{to}</span>
                    </div>
                  );
                }
                return null;
              })()}
            </div>
          </div>
        );
      })}

      {hasMore && (
        <button
          type="button"
          onClick={loadMore}
          disabled={loadingMore}
          className="w-full py-2 text-sm font-medium text-blue-600 hover:bg-blue-50 rounded-lg disabled:opacity-50"
        >
          {loadingMore ? 'Loading…' : 'Load more'}
        </button>
      )}
    </div>
  );
}
