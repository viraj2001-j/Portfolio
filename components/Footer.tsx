import { nav, person } from '@/data/content';

export default function Footer() {
  return (
    <footer className="footer tone-ink">
      <div className="wrap footer-row">
        <p className="footer-name">{person.name}<span>Software engineering student, Sri Lanka</span></p>
        <nav aria-label="Footer">
          {nav.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
        </nav>
        <a className="footer-top" href="#top">Back to top</a>
      </div>
      <div className="wrap footer-base">
        <p>© {new Date().getFullYear()} {person.name}. Designed and built in Sri Lanka.</p>
      </div>
    </footer>
  );
}
