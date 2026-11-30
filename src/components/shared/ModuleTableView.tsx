"use client";

import React, { useMemo, useState } from "react";

export interface ModuleTableViewProps {
  title: string;
  icon: string;
  description: string;
  columns: string[];
  rows: string[][];
  actionLabel?: string;
  onActionClick?: () => void;
  extraContent?: React.ReactNode;
}

export default function ModuleTableView({
  title,
  icon,
  description,
  columns,
  rows,
  actionLabel = "+ Add New",
  onActionClick,
  extraContent,
}: ModuleTableViewProps) {
  const [search, setSearch] = useState("");

  const filteredRows = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter((row) =>
      row.some((cell) => cell.toLowerCase().includes(q))
    );
  }, [rows, search]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="flex items-center gap-2 text-2xl font-bold text-slate-900 dark:text-white">
          <span>{icon}</span> {title}
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          {description}
        </p>
      </div>

      {extraContent}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <search className="flex items-center gap-2">
          <label htmlFor="module-search" className="visually-hidden">
            Search {title}
          </label>
          <input
            id="module-search"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={`Search ${title.toLowerCase()}...`}
            className="erp-input rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
          />
        </search>
        {onActionClick && (
          <button
            type="button"
            onClick={onActionClick}
            className="min-h-12 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            {actionLabel}
          </button>
        )}
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <table className="w-full text-left">
          <thead className="bg-slate-50 dark:bg-slate-950/50">
            <tr>
              {columns.map((col) => (
                <th
                  key={col}
                  className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filteredRows.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-4 py-8 text-center text-sm text-slate-500 dark:text-slate-400"
                >
                  No matching records found.
                </td>
              </tr>
            ) : (
              filteredRows.map((row, rowIdx) => (
                <tr
                  key={`${row[0] ?? "row"}-${rowIdx}`}
                  className="border-t border-slate-100 dark:border-slate-800"
                >
                  {row.map((cell, cellIdx) => (
                    <td
                      key={`${rowIdx}-${cellIdx}`}
                      className="px-4 py-3 text-sm text-slate-700 dark:text-slate-300"
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between text-sm text-slate-500 dark:text-slate-400">
        <p>
          Showing {filteredRows.length} of {rows.length} results
        </p>
      </div>
    </div>
  );
}
