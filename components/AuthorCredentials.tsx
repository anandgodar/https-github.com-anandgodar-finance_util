import React from 'react';
import Link from 'next/link';

type AuthorCredentialsProps = {
  /** Real last-reviewed date (e.g. "2026-12-24"). Omitted: no date shown. */
  updated?: string;
};

// Person-less on purpose. Only claims we can back up: no credentials, no
// "reviewed by", and no date that is really the visitor's current date.
export default function AuthorCredentials({ updated }: AuthorCredentialsProps) {
  const label = updated
    ? new Date(updated + 'T00:00:00Z').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })
    : null;

  return (
    <section className="bg-slate-50 rounded-2xl border border-slate-200 p-6 mt-8 text-sm text-slate-700 space-y-2">
      <h2 className="text-lg font-bold text-slate-900">About this calculator</h2>
      <p>
        QuantCurb applies 2026 rules published by the IRS, the Social Security Administration and state revenue
        departments. The formulas and what they leave out are on the{' '}
        <Link href="/methodology-assumptions/" className="text-indigo-600 font-semibold hover:underline">how we calculate</Link>{' '}
        page. Results are estimates, not tax advice.
      </p>
      {label && <p className="text-slate-500">Figures checked {label}</p>}
    </section>
  );
}
