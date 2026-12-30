import Link from 'next/link';
import { events, fmt } from '@/lib/events';
export const dynamic = 'force-dynamic'; // SSR: HTML әр сұрауда жасалады

export default async function Home({ searchParams }) {
  const q = String((await searchParams).q ?? '').trim();
  const now = new Date();
  const today = now.toLocaleDateString('en-CA', { timeZone:'Asia/Almaty' });
  const list = events.filter(e => e.date >= today && `${e.title} ${e.type}`.toLowerCase().includes(q.toLowerCase()));
  return (<>
    <section className="hero">
      <h1>Бос уақытыңызда қайда барасыз?</h1>
      <form action="/"><input name="q" defaultValue={q} placeholder="Атауы немесе санаты" aria-label="Іздеу" /><button>Іздеу</button></form>
      <p>Жаңартылды: {now.toLocaleTimeString('ru-RU', { timeZone:'Asia/Almaty' })}</p>
    </section>
    {list.length === 0 ? <div className="empty"><h2>Ештеңе табылмады</h2><p>Басқа сөзбен іздеңіз немесе <Link href="/">барлық іс-шараны көріңіз</Link>.</p></div> :
    <ul className="list">{list.map(e => { const d = fmt(e.date); const left = Math.round((Date.parse(e.date) - Date.parse(today)) / 864e5); return (
      <li key={e.id}><Link href={`/events/${e.id}`} className="ticket">
        <time dateTime={e.date}><b>{d.day}</b>{d.month}</time>
        <div><h2>{e.title}</h2><p>{e.time}, {e.place}</p><span>{e.type}</span><em>{left ? `${left} күн қалды` : 'Бүгін'}</em></div>
      </Link></li>); })}</ul>}
  </>);
}
