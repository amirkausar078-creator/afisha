import Link from 'next/link';
import { notFound } from 'next/navigation';
import { events, fmt } from '@/lib/events';
export const generateStaticParams = () => events.map(e => ({ id:e.id })); // SSG
export const dynamicParams = false;
export default async function Event({ params }) {
  const { id } = await params;
  const e = events.find(x => x.id === id);
  if (!e) notFound();
  const d = fmt(e.date);
  return (<article className="page"><h1>{e.title}</h1><p className="when">{d.day} {d.month}, {e.time}. {e.place}</p><p>{e.text}</p><Link className="back" href="/">Барлық іс-шараға оралу</Link></article>);
}
