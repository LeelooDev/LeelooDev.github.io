import { Link } from 'react-router-dom'
import { useI18n } from '../i18n'

export function ArchivePage() {
  const { lang, t } = useI18n()

  return (
    <div className="page">
      <section className="section" style={{ paddingTop: 64, paddingBottom: 80 }}>
        <h1 className="page-h1">{t('archiveTitle')}</h1>
        <div className="empty-state" style={{ marginTop: 28 }}>
          <div className="empty-state-label">ARCHIVE · EMPTY</div>
          <div className="empty-state-text">
            {lang === 'zh' ? '归档已清空，新内容整理中。' : 'Archive is currently empty.'}
          </div>
          <Link className="btn-outline" to="/articles">
            {lang === 'zh' ? '查看最新文章' : 'VIEW LATEST ARTICLE'}
          </Link>
        </div>
      </section>
    </div>
  )
}
