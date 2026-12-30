import Link from 'next/link';
import { Unbounded, Manrope } from 'next/font/google';
import Register from './register';
import './globals.css';
const head = Unbounded({ subsets:['cyrillic','cyrillic-ext','latin'], variable:'--head' });
const body = Manrope({ subsets:['cyrillic','cyrillic-ext','latin'], variable:'--body' });
export const metadata = { title:'Афиша — іс-шаралар каталогы', description:'Іс-шараны тауып, мәліметін ашыңыз' };
export const viewport = { themeColor:'#232766' };
export default function Layout({ children }) {
  return (<html lang="kk" className={`${head.variable} ${body.variable}`}><body>
    <header><Link href="/" className="logo">Афиша</Link><nav><Link href="/">Іс-шаралар</Link><Link href="/about">Анықтама</Link></nav></header>
    <main>{children}</main><Register />
  </body></html>);
}
