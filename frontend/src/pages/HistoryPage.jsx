import React, { useEffect, useState, useCallback } from 'react';
// [CHANGED] Added Download, RefreshCw, and X icons for Export CSV, Retry, and Clear Filters
import {
  Search,
  Clock,
  CheckCircle2,
  Download,
  RefreshCw,
  X,
} from 'lucide-react';

const API_BASE_URL = 'http://127.0.0.1:8000/api';

function getModeBadgeClass(label = '') {
  const normalized = label.toLowerCase();
  if (normalized.includes('sign to text')) {
    return 'bg-teal-50 text-[#0F766E] border-teal-200';
  }
  if (normalized.includes('text to sign')) {
    return 'bg-blue-50 text-[#1D4ED8] border-blue-200';
  }
  if (normalized.includes('voice to sign')) {
    return 'bg-purple-50 text-[#7E22CE] border-purple-200';
  }
  return 'bg-[#F5F8FA] text-[#142D4E] border-[#E2E8F0]';
}

export default function HistoryPage({ user = { name: 'User' } }) {
  const [history, setHistory] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterMode, setFilterMode] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const userEmail = user?.email;

  // [CHANGED] Extracted fetchHistory into useCallback to support the Retry button
  const fetchHistory = useCallback(
    async (signal) => {
      if (!userEmail) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError('');

        // Reuses dashboard endpoint for now until a dedicated /history endpoint is added
        const res = await fetch(
          `${API_BASE_URL}/dashboard/${encodeURIComponent(userEmail)}`,
          signal ? { signal } : undefined
        );

        if (!res.ok) {
          throw new Error(`History API error: ${res.status}`);
        }

        const data = await res.json();
        if (Array.isArray(data.recent_translations)) {
          setHistory(data.recent_translations);
        }
      } catch (err) {
        if (err.name !== 'AbortError') {
          console.error('Failed to load translation history:', err);
          setError('Unable to load translation history. Please try again.');
        }
      } finally {
        if (!signal?.aborted) {
          setLoading(false);
        }
      }
    },
    [userEmail]
  );

  useEffect(() => {
    const controller = new AbortController();
    fetchHistory(controller.signal);
    return () => controller.abort();
  }, [fetchHistory]);

  const modes = ['All', 'Sign to Text', 'Text to Sign', 'Voice to Sign'];

  const filteredHistory = history.filter((item) => {
    const modeLabel = (item.sign || item.mode || '').toLowerCase();
    const textLabel = (item.text || item.translation || '').toLowerCase();
    const matchesSearch =
      modeLabel.includes(searchQuery.toLowerCase()) ||
      textLabel.includes(searchQuery.toLowerCase());
    const matchesMode =
      filterMode === 'All' || modeLabel.includes(filterMode.toLowerCase());
    return matchesSearch && matchesMode;
  });

  // [ADDED] Reset search query and mode filter
  const hasActiveFilters = searchQuery.trim() !== '' || filterMode !== 'All';
  const handleClearFilters = () => {
    setSearchQuery('');
    setFilterMode('All');
  };

  // [ADDED] Export filtered translation history to a downloadable CSV file
  const handleExportCSV = () => {
    if (filteredHistory.length === 0) return;

    const headers = ['Mode', 'Translation', 'Time', 'Confidence / Status'];
    const escapeCell = (value) => `"${String(value ?? '').replace(/"/g, '""')}"`;

    const rows = filteredHistory.map((item) => [
      escapeCell(item.sign || item.mode || 'Translation'),
      escapeCell(item.text || item.translation || ''),
      escapeCell(item.time || item.created_at || 'Recently'),
      escapeCell(
        item.confidence != null
          ? `${item.confidence}%`
          : item.status || 'Completed'
      ),
    ]);

    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.download = 'sayora-translation-history.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Search and Filter Bar */}
      <div className="bg-white border border-[#E2E8F0] rounded-[12px] p-4 flex flex-col lg:flex-row gap-3 lg:items-center lg:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search translations..."
            className="w-full h-[40px] pl-9 pr-3 border border-[#E2E8F0] rounded-[8px] text-[14px] text-[#1E293B] focus:outline-none focus:border-[#0F766E]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {modes.map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setFilterMode(mode)}
              className={`px-3 py-1.5 rounded-full text-[12px] font-medium border transition cursor-pointer ${
                filterMode === mode
                  ? 'bg-[#0F766E] text-white border-[#0F766E]'
                  : 'bg-[#F5F8FA] text-[#64748B] border-[#E2E8F0] hover:text-[#142D4E]'
              }`}
            >
              {mode}
            </button>
          ))}

          {/* [ADDED] Clear Filters button (shown only when a search or mode filter is active) */}
          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleClearFilters}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[12px] font-medium border border-red-200 bg-red-50 text-red-600 hover:bg-red-100 transition cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              Clear
            </button>
          )}
        </div>
      </div>

      {/* History List */}
      <div className="bg-white border border-[#E2E8F0] rounded-[12px] p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-3">
            <h4 className="text-[16px] font-semibold text-[#142D4E]">
              All Translation Activities
            </h4>
            <span className="text-[12px] text-[#64748B]">
              {filteredHistory.length} records
            </span>
          </div>

          {/* [ADDED] Export CSV button */}
          <button
            type="button"
            onClick={handleExportCSV}
            disabled={filteredHistory.length === 0 || loading}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 bg-[#F5F8FA] hover:bg-slate-200 disabled:opacity-50 disabled:cursor-not-allowed text-[#142D4E] border border-[#E2E8F0] rounded-[8px] text-[12px] font-medium transition cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Export CSV
          </button>
        </div>

        {/* [CHANGED] Added loading skeleton rows and Retry button */}
        {loading ? (
          <div className="space-y-3 py-2 animate-pulse">
            {Array.from({ length: 3 }).map((_, idx) => (
              <div
                key={idx}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-2 border-b border-[#E2E8F0] last:border-0"
              >
                <div className="flex items-center gap-2.5">
                  <div className="h-5 w-24 bg-slate-200 rounded-full" />
                  <div className="h-4 w-40 bg-slate-200 rounded" />
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-3 w-16 bg-slate-200 rounded" />
                  <div className="h-5 w-16 bg-slate-200 rounded-full" />
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="py-6 flex flex-col items-center justify-center gap-3 text-center">
            <p className="text-sm text-red-600">{error}</p>
            <button
              type="button"
              onClick={() => fetchHistory()}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#0F766E] hover:bg-[#0d655e] text-white text-[13px] font-medium rounded-[8px] transition cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Retry
            </button>
          </div>
        ) : filteredHistory.length === 0 ? (
          <p className="text-sm text-[#64748B] py-6 text-center">
            No matching translation records found.
          </p>
        ) : (
          <div className="divide-y divide-[#E2E8F0]">
            {filteredHistory.map((item, index) => {
              const modeLabel = item.sign || item.mode || 'Translation';
              return (
                <div
                  key={item.id ?? index}
                  className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[14px]"
                >
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className={`px-2.5 py-0.5 border rounded-full text-[12px] font-medium ${getModeBadgeClass(
                        modeLabel
                      )}`}
                    >
                      {modeLabel}
                    </span>
                    <span className="text-[#1E293B] font-medium">
                      {item.text || item.translation || 'Translation activity'}
                    </span>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="text-[12px] text-[#64748B] flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {item.time || item.created_at || 'Recently'}
                    </span>
                    <span className="px-2.5 py-0.5 bg-green-50 text-[#16A34A] border border-green-200 rounded-full text-[12px] font-medium flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {item.confidence != null
                        ? `${item.confidence}%`
                        : item.status || 'Completed'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
