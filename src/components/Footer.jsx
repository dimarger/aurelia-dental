import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { LangContext } from '../App.jsx';

export default function Footer() {
  const { lang, t } = useContext(LangContext);
  return (
    <footer className="footer section-pad">
      <div className="footer-grid">
        <div>
          <Link className="brand footer-brand" to="/"><span>AURELIA</span><span>DENTAL</span></Link>
          <p>{lang === 'ru' ? 'Демо сайта стоматологии из портфолио Дмитрия Моисеенко.' : 'A dental website demo from Dmitry Moiseenko’s portfolio.'}</p>
        </div>
        <a href="https://dimarger.github.io/portfolio/#aurelia-dental">{lang === 'ru' ? 'К портфолио разработчика' : 'Developer portfolio'} ↗</a>
      </div>
      <div className="footer-bottom"><span>© 2026 Aurelia Dental</span><Link to="/book">{t.cta}</Link></div>
    </footer>
  );
}
