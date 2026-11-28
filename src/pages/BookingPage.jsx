import { useContext } from 'react';
import Breadcrumbs from '../components/Breadcrumbs.jsx';
import BookingForm from '../components/BookingForm.jsx';
import { LangContext } from '../App.jsx';

export default function BookingPage() {
  const { lang, t } = useContext(LangContext);
  return (
    <section className="section-pad booking-page page-transition">
      <Breadcrumbs current={t.contact} />
      <div className="booking-layout">
        <div className="booking-copy">
          <span className="eyebrow">{lang === 'ru' ? 'Демонстрационная форма' : 'Demo appointment form'}</span>
          <h1>{t.cta}</h1>
          <p>{lang === 'ru' ? 'Попробуйте форму на вымышленных данных. Она работает в браузере и не отправляет заявку в клинику.' : 'Try the form with sample details. It runs in your browser and does not book a real appointment.'}</p>
        </div>
        <BookingForm />
      </div>
    </section>
  );
}
