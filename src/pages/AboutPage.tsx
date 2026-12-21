import { Link } from 'react-router-dom'
import { useProfile } from '../lib'
import { useI18n } from '../i18n'

export function AboutPage() {
  const { lang, t } = useI18n()

  const { data } = useProfile()
  return (
    <div className="page">
      <section className="section" style={{ paddingTop: 64, paddingBottom: 80 }}>
        <h1 className="page-h1">{t('navAbout')}</h1>
        <div className="project-block-label">{data.title} · 2017 —</div>
        <p className="project-detail-lead">{data.bio}</p>
        <p className="project-stack">Objective-C · Swift · SwiftUI</p>
        <Link className="btn-outline" to="/projects">
          {lang === 'zh' ? '查看我的项目 →' : 'Explore my projects →'}
        </Link>
      </section>
    </div>
  )
}
