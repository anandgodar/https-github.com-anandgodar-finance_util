import React from 'react';
import Link from 'next/link';

// Brand author, not a person (owner decision, Nov 2026). Only claims the site
// itself can back up: no credentials, no career history, no figures.
const AuthorBio: React.FC = () => (
  <aside className="mt-12 pt-8 border-t border-slate-200 text-sm text-slate-600 leading-relaxed">
    <p className="font-bold text-slate-900 mb-1">Written and checked by QuantCurb</p>
    <p>
      An independent site of US money calculators. The sources for this guide are listed above.{' '}
      <Link href="/methodology-assumptions/" className="text-indigo-600 font-semibold hover:underline">How we calculate</Link>{' '}
      ·{' '}
      <Link href="/contact-us/" className="text-indigo-600 font-semibold hover:underline">Report a mistake</Link>
    </p>
  </aside>
);

export default AuthorBio;
