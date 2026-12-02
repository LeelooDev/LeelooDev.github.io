import { Link } from 'react-router-dom'
import { useI18n } from '../i18n'

export function AboutPage() {
  const { lang, t } = useI18n()

  return (
    <div className="page">
      <section className="section" style={{ paddingTop: 64, paddingBottom: 80 }}>
        <h1 className="page-h1">{t('navAbout')}</h1>
        <div className="empty-state" style={{ marginTop: 28 }}>
          <div className="empty-state-label">ABOUT · EMPTY</div>
          <div className="empty-state-text">
            {lang === 'zh' ? '个人介绍已清空，即将更新全新内容。' : 'About page is currently empty.'}
          </div>
          <Link className="btn-outline" to="/">
            {lang === 'zh' ? '返回首页' : 'BACK HOME'}
          </Link>
        </div>
      </section>
    </div>
  )
}
