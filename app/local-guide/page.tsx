import type { Metadata } from 'next';
import { LocalGuide } from '@/components/local-guide';
import { navEntry, navMetadata } from '@/lib/nav';

const page = navEntry('/local-guide');

export const metadata: Metadata = navMetadata(page);

// The Austin Local Guide: a newcomer's welcome to the city, picked by our walkers. Its hero carries its own
// <h1>; the sections are in components/local-guide.tsx and the content in lib/local-guide.ts.
export default function LocalGuidePage() {
  return <LocalGuide />;
}
