import { useEffect, useMemo, useRef, useState } from 'react'
import { Menu, Search, X } from 'lucide-react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useI18n, type MessageKey } from '../i18n'
import { readingMinutes, useNotes, useProfile, usePosts, useSiteSettings } from '../lib'
import { pageMeta } from '../meta'

const NAV_ITEMS: { to: string; key: MessageKey; end?: boolean }[] = [
  { to: '/', key: 'navHome', end: true },
  { to: '/articles', key: 'navArticles' },
  { to: '/projects', key: 'navProjects' },
  { to: '/archive', key: 'navArchive' },
  { to: '/notes', key: 'navNotes' },
  { to: '/about', key: 'navAbout' },
]

// 站点现在只有一套纸张浅色主题，主题切换下线。恢复双主题时取消本文件里的主题注释，
// 并同步恢复 index.html / styles.css / GradientWaves.tsx 里注释掉的浅色代码。
// type Theme = 'dark' | 'light'

export function SiteLayout() {
  const { lang, toggleLang, t } = useI18n()
  const { pathname } = useLocation()
  const settings = useSiteSettings()
  const profile = useProfile()
  // 首帧固定 dark 以匹配预渲染结果，真实值由挂载后的 effect 恢复。背景色不会闪：
  // index.html 里的内联脚本在 hydrate 之前就设好了 body[data-theme]。
  // const [theme, setTheme] = useState<Theme>('dark')
  // const restoredTheme = useRef(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [navDark, setNavDark] = useState(pathname === '/')

  const siteName = settings.data?.siteName ?? 'MacOazo'
  const contactEmail = settings.data?.contactEmail ?? 'tiantiancoolcool@gmail.com'

  // 对齐 Native Security 的滚动自适应导航栏：精确以浅色内容起点(#light-content-start)与暗色页脚(.site-footer)为界切换。
  useEffect(() => {
    const updateTheme = () => {
      const footer = document.querySelector<HTMLElement>('.site-footer')
      if (footer && footer.getBoundingClientRect().top <= 64) {
        setNavDark(true)
        return
      }
      if (pathname !== '/') {
        setNavDark(false)
        return
      }
      const lightStart = document.querySelector<HTMLElement>('#light-content-start')
      if (!lightStart) {
        setNavDark(false)
        return
      }
      setNavDark(lightStart.getBoundingClientRect().top > 64)
    }
    updateTheme()
    window.addEventListener('scroll', updateTheme, { passive: true })
    window.addEventListener('resize', updateTheme)
    return () => {
      window.removeEventListener('scroll', updateTheme)
      window.removeEventListener('resize', updateTheme)
    }
  }, [pathname])

  // 标题走和预渲染同一份 pageMeta，客户端导航后才不会退化成站点名。
  useEffect(() => {
    document.title = pageMeta(pathname, lang).title
    const robots = document.querySelector('meta[name="robots"]') ?? document.head.appendChild(document.createElement('meta'))
    robots.setAttribute('name', 'robots')
    robots.setAttribute('content', settings.data?.allowIndexing === false ? 'noindex,nofollow' : 'index,follow')
  }, [pathname, lang, settings.data?.allowIndexing])

  useEffect(() => {
    setMobileNavOpen(false)
  }, [pathname])

  // useEffect(() => {
  //   if (localStorage.getItem('macoazo-theme') === 'light') setTheme('light')
  //   restoredTheme.current = true
  // }, [])

  // useEffect(() => {
  //   document.body.dataset.theme = theme
  //   // 恢复完成前不要回写，否则首帧的 dark 会覆盖掉用户存的 light。
  //   if (restoredTheme.current) localStorage.setItem('macoazo-theme', theme)
  // }, [theme])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setSearchOpen((open) => !open)
      } else if (event.key === 'Escape') {
        setSearchOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const externalContacts = profile.data?.contacts?.filter((contact) => !contact.url.startsWith('mailto:')) ?? []

  return (
    <>
      <header className="site-nav" data-theme={navDark ? 'dark' : 'light'}>
        <div className="site-nav-inner">
          <button
            className="mobile-menu-btn"
            aria-label={mobileNavOpen ? t('closeMenu') : t('openMenu')}
            aria-expanded={mobileNavOpen}
            onClick={() => setMobileNavOpen((open) => !open)}
          >
            {mobileNavOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
          <NavLink className="brand" to="/">
            <BrandMark />
            <span className="brand-text">
              <span className="brand-name">{siteName}</span>
            </span>
          </NavLink>
          <nav className={`nav-links${mobileNavOpen ? ' is-open' : ''}`} aria-label={t('mainNav')}>
            {NAV_ITEMS.map(({ to, key, end }) => (
              <NavLink key={to} to={to} end={end}>{t(key)}</NavLink>
            ))}
          </nav>
          <div className="nav-actions">
            <button
              className="search-btn"
              aria-label={t('search')}
              onClick={() => {
                setMobileNavOpen(false)
                setSearchOpen(true)
              }}
            >
              <Search className="search-icon" aria-hidden="true" />
              <span>{t('search')}</span>
              <kbd>⌘K</kbd>
            </button>
            <button className="theme-btn lang-btn" title={t('langToggle')} onClick={toggleLang}>
              {lang === 'zh' ? 'EN' : '中'}
            </button>
            <a className="btn-primary nav-cta" href={`mailto:${contactEmail}`}>{t('navCta')}</a>
            {/* 主题切换下线，按钮一并隐藏。
            <button
              className="theme-btn"
              title={t('themeToggle')}
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            >
              {theme === 'dark' ? '◐' : '◑'}
            </button>
            */}
          </div>
        </div>
      </header>

      <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Outlet />
      </main>

      <div className="site-footer-wrap">
        {/* Section 11: Sweeping Diagonal Dark Topographic CTA Banner (1:1 Native Security) */}
        <section className="n-bottom-cta">
          <svg
            className="n-bottom-cta-topo"
            viewBox="0 0 1440 420"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M0 420 L0 64 Q420 130 860 66 T1440 16 L1440 420 Z" fill="#1c1c1c" />
            <path d="M0 420 L0 94 Q460 156 900 94 T1440 48 L1440 420 Z" fill="#171717" />
            <path d="M0 420 L0 128 Q500 182 940 122 T1440 82 L1440 420 Z" fill="#121212" />
          </svg>
          <div className="n-bottom-cta-inner">
            <h2 className="n-bottom-cta-title">
              {lang === 'zh'
                ? '想一起探索下一代数字人与 AI 视觉工作流吗？'
                : 'Ready to build the next generation of digital humans and AI workflows?'}
            </h2>
            <span className="n-btn-frame is-primary">
              <a className="btn-primary" href={`mailto:${contactEmail}`}>{t('footerCtaButton')}</a>
            </span>
          </div>
        </section>

        <footer className="site-footer">
          <div className="footer-inner n-footer-grid">
            <div className="footer-col">
              <div className="footer-col-label">{lang === 'zh' ? '导航' : 'PLATFORM'}</div>
              <div className="footer-col-links">
                {NAV_ITEMS.map(({ to, key }) => <NavLink key={to} to={to}>{t(key)}</NavLink>)}
              </div>
            </div>
            <div className="footer-col">
              <div className="footer-col-label">{lang === 'zh' ? '核心方向' : 'SOLUTIONS'}</div>
              <div className="footer-col-links">
                <NavLink to="/projects">{lang === 'zh' ? 'iOS 原生架构' : 'iOS Architecture'}</NavLink>
                <NavLink to="/projects">{lang === 'zh' ? 'AI Agent 工程' : 'AI Agents'}</NavLink>
                <NavLink to="/projects">{lang === 'zh' ? '医学影像交互' : 'Medical Imaging'}</NavLink>
                <NavLink to="/articles">{lang === 'zh' ? '设计系统实践' : 'Design Systems'}</NavLink>
              </div>
            </div>
            <div className="footer-col">
              <div className="footer-col-label">{lang === 'zh' ? '写作与知识库' : 'RESOURCES'}</div>
              <div className="footer-col-links">
                <NavLink to="/articles">{t('navArticles')}</NavLink>
                <NavLink to="/notes">{t('navNotes')}</NavLink>
                <NavLink to="/archive">{t('navArchive')}</NavLink>
                <a href="/rss.xml">RSS Feed</a>
              </div>
            </div>
            <div className="footer-col">
              <div className="footer-col-label">{t('footerElsewhere')}</div>
              <div className="footer-col-links">
                {externalContacts.map((contact) => (
                  <a key={contact.url} href={contact.url} target="_blank" rel="noreferrer">{contact.label || contact.type}</a>
                ))}
              </div>
            </div>
            <div className="footer-col">
              <div className="footer-col-label">{t('footerContact')}</div>
              <div className="footer-col-links">
                <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
                {profile.data?.location ? <span className="footer-loc">{profile.data.location}</span> : null}
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <div className="footer-bottom-inner">
              <div className="footer-legal-left">
                <div className="footer-brand-row">
                  <BrandMark />
                  <span>{siteName}</span>
                </div>
                <span className="footer-copy">
                  {lang === 'zh' ? `© 2026 ${siteName} 保留所有权利。` : `© 2026 ${siteName}. All rights reserved.`}
                </span>
              </div>
              <div className="footer-badges">
                <span>REACT 19</span>
                <span>TYPESCRIPT</span>
                <span>SSR PRERENDERED</span>
                <span>OPEN SOURCE</span>
              </div>
            </div>
          </div>

          {/* Oversized Embossed Bottom Wordmark (1:1 Native Security Footer Signature) */}
          <div className="footer-wordmark" aria-hidden="true">
            <span>{siteName}</span>
          </div>
        </footer>
      </div>

      {searchOpen ? <SearchOverlay onClose={() => setSearchOpen(false)} /> : null}
    </>
  )
}

function BrandMark() {
  return (
    <svg className="brand-mark-svg" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      {/* 几何折叠丝带风格 M 徽标：呼应 Native 立体切角美学 */}
      <path d="M3 23V6.2C3 5.54 3.54 5 4.2 5H8.6L14 14.4L11.2 19.2L7.5 12.6V23H3Z" fill="currentColor" />
      <path d="M14 14.4L19.4 5H23.8C24.46 5 25 5.54 25 6.2V23H20.5V12.6L15.4 21.5L14 19.2V14.4Z" fill="currentColor" />
      <path d="M11.6 19.8L14 15.6L16.4 19.8L14 23.6L11.6 19.8Z" fill="#599678" />
    </svg>
  )
}

function SearchOverlay({ onClose }: { onClose: () => void }) {
  const { t, categoryLabel, minutes } = useI18n()
  const [query, setQuery] = useState('')
  const posts = usePosts()
  const notes = useNotes()
  const profile = useProfile()
  const navigate = useNavigate()
  const inputRef = useRef<HTMLInputElement>(null)

  // 同样要用花括号：简写会把返回值交给 React 当清理函数（见 PostPage 里的同类注释）。
  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const results = useMemo(() => {
    const keyword = query.trim().toLowerCase()
    const allPosts = posts.data?.items ?? []
    const projects = profile.data?.projects ?? []
    const allNotes = notes.data ?? []
    const postMatches = (keyword
      ? allPosts.filter((post) =>
          `${post.title} ${post.category} ${post.tags.join(' ')}`.toLowerCase().includes(keyword))
      : allPosts.slice(0, 4)
    ).slice(0, 6).map((post) => ({
      key: `post-${post.slug}`,
      type: t('typeArticle'),
      title: post.title,
      meta: `${categoryLabel(post.category)} · ${minutes(readingMinutes(post))}`,
      go: () => navigate(`/posts/${post.slug}`),
    }))
    const projectMatches = (keyword
      ? projects.filter((project) => `${project.name} ${project.description}`.toLowerCase().includes(keyword))
      : projects.slice(0, 2)
    ).slice(0, 4).map((project, index) => ({
      key: `project-${index}-${project.name}`,
      type: t('typeProject'),
      title: project.name,
      meta: project.role,
      go: () => navigate('/projects'),
    }))
    const noteMatches = (keyword
      ? allNotes.filter((note) => `${note.title} ${note.group}`.toLowerCase().includes(keyword))
      : allNotes.slice(0, 2)
    ).slice(0, 4).map((note) => ({
      key: `note-${note.slug}`,
      type: t('typeNote'),
      title: note.title,
      meta: `${note.group} · ${minutes(note.readingMinutes)}`,
      go: () => navigate(`/notes/${note.slug}`),
    }))
    return [...postMatches, ...projectMatches, ...noteMatches]
  }, [query, posts.data, profile.data, notes.data, navigate, t, categoryLabel, minutes])

  const open = (go: () => void) => {
    go()
    onClose()
  }

  return (
    <div className="search-overlay" onClick={onClose}>
      <div className="search-panel" onClick={(event) => event.stopPropagation()}>
        <div className="search-input-row">
          <i>→</i>
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' && results[0]) open(results[0].go)
            }}
            placeholder={t('searchPlaceholder')}
          />
          <kbd>ESC</kbd>
        </div>
        <div className="search-results">
          <div className="search-hint">{query.trim() ? t('searchResults') : t('searchSuggested')}</div>
          {results.map((result) => (
            <button key={result.key} className="search-result" onClick={() => open(result.go)}>
              <span className="search-result-type">{result.type}</span>
              <span className="search-result-title">{result.title}</span>
              <span className="search-result-meta">{result.meta}</span>
            </button>
          ))}
          {query.trim() && results.length === 0 ? (
            <div className="search-empty">
              <div className="search-empty-label">{t('searchNoResults')}</div>
              <div className="search-empty-text">{t('searchNoResultsText')}</div>
            </div>
          ) : null}
        </div>
        <div className="search-foot">
          <span>{t('searchOpenHint')}</span>
          <span>{t('searchCloseHint')}</span>
          <span>{t('searchToggleHint')}</span>
        </div>
      </div>
    </div>
  )
}
