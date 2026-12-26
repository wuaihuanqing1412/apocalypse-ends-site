import React from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../i18n.jsx'
import { LINKS, MOD_INFO } from '../data/site.js'
import { asset } from '../lib/assets.js'

export default function Footer() {
  const { t, pick, lang } = useLang()
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__grid">
          <div className="footer__brand">
            <Link to="/" className="brand">
              <img className="brand__mark" src={asset('img/logo-mark.png')} alt="" width="36" height="36" />
              <span className="brand__text">
                <span className="brand__zh">{lang === 'zh' ? '神话编织者' : 'Mythwoven'}</span>
                <span className="brand__en">{lang === 'zh' ? 'MYTHWOVEN · 天启终焉' : 'APOCALYPSE ENDS'}</span>
              </span>
            </Link>
            <p>{t('footer.tagline')}</p>
            <p className="mono" style={{ color: '#7d7468', marginTop: 14 }}>
              v{MOD_INFO.version} · {MOD_INFO.loaders.join(' / ')}
            </p>
          </div>

          <div>
            <h4>{t('footer.explore')}</h4>
            <ul>
              <li>
                <Link to="/guide">{t('nav.guide')}</Link>
              </li>
              <li>
                <Link to="/world">{t('nav.world')}</Link>
              </li>
              <li>
                <Link to="/bestiary">{t('nav.bestiary')}</Link>
              </li>
              <li>
                <Link to="/systems">{t('nav.systems')}</Link>
              </li>
              <li>
                <Link to="/workshop">{t('nav.workshop')}</Link>
              </li>
              <li>
                <Link to="/about">{t('nav.about')}</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4>{t('footer.resources')}</h4>
            <ul>
              <li>
                <a href={LINKS.modrinth} target="_blank" rel="noopener noreferrer">
                  {t('footer.modrinth')} ↗
                </a>
              </li>
              <li>
                <a href={LINKS.afdian} target="_blank" rel="noopener noreferrer">
                  {t('footer.afdian')} ↗
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4>{t('footer.author')}</h4>
            <ul>
              <li className="muted" style={{ fontSize: 12.5 }}>
                {pick(MOD_INFO.author)}
              </li>
              <li className="muted" style={{ fontSize: 12.5 }}>
                {pick(MOD_INFO.license)}
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            © {year} {pick(MOD_INFO.author)} · MYTHWOVEN / APOCALYPSE ENDS. {t('footer.rights')}.
          </span>
          <span>{t('footer.sourceNote')}</span>
          <Link to="/lab" style={{ color: '#6f665a', fontSize: 11, letterSpacing: '.08em' }}>
            {lang === 'zh' ? 'JVM 测试' : 'JVM Lab'}
          </Link>
        </div>
      </div>
    </footer>
  )
}
