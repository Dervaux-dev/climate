import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function NavBar() {
  const { t, i18n } = useTranslation();

  return (
    <header className="topbar">
      <div className="brand">{t('title')}</div>
      <nav>
        <Link to="/">{t('farms')}</Link>
        <Link to="/farms/new">{t('addFarm')}</Link>
        <Link to="/agronomist">Agronomist</Link>
      </nav>
      <div className="lang-switcher">
        <button className={`lang-btn ${i18n.language === 'en' ? 'active' : ''}`} onClick={() => i18n.changeLanguage('en')}>
          EN
        </button>
        <button className={`lang-btn ${i18n.language === 'rw' ? 'active' : ''}`} onClick={() => i18n.changeLanguage('rw')}>
          RW
        </button>
      </div>
    </header>
  );
}
