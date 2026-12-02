import { useState } from 'react'
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Code2,
  Compass,
  Cpu,
  Layers,
  Network,
  Shield,
  Sparkles,
  Terminal,
  X,
  Zap,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { HomeSkeleton } from '../components/Skeleton'
import { TopographicCanvas } from '../components/TopographicCanvas'
import { useI18n } from '../i18n'
import { postDate, readingMinutes, usePosts } from '../lib'
import type { ProfileExperience } from '../types'

const STACK_LAYERS = [
  {
    id: 'keyframe',
    nameZh: '多参考换装定妆',
    nameEn: 'Multi-Ref Keyframing',
    statementZh: '人脸原颜与目标穿搭在生图阶段即被像素级锁定',
    statementEn: 'Facial identity and target outfit are pixel-locked before motion',
    descZh: '融合 <Picture 1> 原颜与 <Picture 2> 穿搭，6 步 Euler 直出 1344×2400 超清 9:16 锚点图。',
    descEn: 'Fuse <Picture 1> face and <Picture 2> outfit to render 1344×2400 9:16 anchors in 6 Euler steps.',
  },
  {
    id: 'turbo',
    nameZh: '480p 三卡并行抽卡',
    nameEn: '480p Parallel Screening',
    statementZh: '低算力高速验证运镜节奏与 185cm 头身比例',
    statementEn: 'Validate camera pacing and body proportions fast at minimal compute',
    descZh: '挂载 4 步 Turbo LoRA 与 3 路独立采样器，单次队列并行输出 3 组候选动态。',
    descEn: 'Pair 4-step Turbo LoRA with 3 parallel samplers to screen motion seeds in one pass.',
  },
  {
    id: 'ghosting',
    nameZh: '16 步零重影与双段精修',
    nameEn: 'Zero-Ghosting Dual HD',
    statementZh: '彻底消除换装边缘残影与远景切镜时的面部崩坏',
    statementEn: 'Eliminate outfit ghosting and long-shot facial distortion across cuts',
    descZh: 'res_multistep 16–20 步采样，将胸上近景互动与低机位全身转体拆为双段独立精修。',
    descEn: 'Split close-up expressions and low-angle full-body motion into dual 20-step HD passes.',
  },
  {
    id: 'closeup',
    nameZh: '15 秒纯近景三幕剧',
    nameEn: '15s 3-Beat Close-Up',
    statementZh: '秒级分镜脚本驱动自然撩发、歪头甜笑与夜景回眸',
    statementEn: 'Second-by-second choreography drives natural micro-expressions',
    descZh: '3 张多角度原颜 + 3 段 124 帧 20 步精修，直出连贯电影级夜景近景长镜头。',
    descEn: 'Three consecutive 124-frame 20-step beats driven by multi-angle anchors and timed cues.',
  },
  {
    id: 'mastering',
    nameZh: 'V2V 重制与 4K QA 交付',
    nameEn: 'V2V Polish & 4K QA',
    statementZh: '每条成片均经 2160×3840 封装与 12 帧接触表逐帧验收',
    statementEn: 'Every final cut ships in 4K verified with an automated 12-frame QA sheet',
    descZh: '二次 V2V 提升肤质与睫毛锐度，自动抽取 12 帧实拍质检图核查一致性。',
    descEn: 'Second-pass V2V lifts skin grain and sharpness, followed by 12-frame contact sheet QA.',
  },
]

const WORKFLOW_SOLUTIONS = [
  {
    code: '01 · IMAGE',
    titleZh: '多参考换装定妆生图',
    titleEn: 'Multi-Ref Outfit Keyframing',
    descZh: '融合原颜特写与穿搭参考，6 步 Euler 直出 1344×2400 超清 9:16 锚点图。',
    descEn: 'Combine face and outfit references to render 1344×2400 9:16 keyframes in 6 steps.',
  },
  {
    code: '02 · REF2VA',
    titleZh: '20 步电影级单段生视频',
    titleEn: '20-Step Cinema Single-Clip',
    descZh: '基于 MiniMaxH3 Ref2VA 完整权重，768×1344 24fps 输出高保真夜景微表情。',
    descEn: 'Full Ref2VA weights generating 768×1344 24fps night-city micro-expressions.',
  },
  {
    code: '03 · TURBO 4-STEP',
    titleZh: '480p 三卡并行高速抽卡',
    titleEn: '480p 3-Way Turbo Sampling',
    descZh: '挂载 4 步 Turbo LoRA 与 3 路并行采样器，低成本快速筛选运镜与比例。',
    descEn: '4-step Turbo LoRA with 3 parallel branches to screen pacing and proportions fast.',
  },
  {
    code: '04 · 16-STEP QA',
    titleZh: '双穿搭 16 步零重影对比',
    titleEn: '16-Step Zero-Ghosting QA',
    descZh: 'res_multistep 16 步采样同场对比蓝开衫与黑大衣，彻底消除换装拖影。',
    descEn: '16-step res_multistep comparing two outfits side-by-side with zero ghosting.',
  },
  {
    code: '05 · DUAL HD',
    titleZh: '黑大衣 HD 双段防变形',
    titleEn: 'Black Coat Dual-Pass HD',
    descZh: '近景互动与低机位全身拆为双段 20 步精修，彻底防止拉远时脸部崩坏。',
    descEn: 'Split close-up and full-body into dual 20-step HD passes to lock facial detail.',
  },
  {
    code: '06 · DUAL HD',
    titleZh: '蓝开衫 HD 双段防变形',
    titleEn: 'Blue Cardigan Dual-Pass HD',
    descZh: '钴蓝麻花开衫与白缎短裙双段 20 步终版，9 秒 4K 12 帧全检零跳变。',
    descEn: 'Dual-pass 20-step HD workflow for the cobalt cardigan look, verified in 4K.',
  },
  {
    code: '07 · 15S CLOSEUP',
    titleZh: '蓝开衫 15 秒纯近景三幕剧',
    titleEn: '15s Close-Up 3-Beat Cut',
    descZh: '三段 124 帧 × 20 步连续脚本：冷艳侧望 → 撩发甜笑 → 夜景回眸定格。',
    descEn: 'Three 124-frame 20-step beats choreographed second-by-second for close-ups.',
  },
  {
    code: '08 · 15S CLOSEUP',
    titleZh: '黑大衣 15 秒纯近景终版',
    titleEn: 'Black Coat 15s Close-Up',
    descZh: '酷飒黑大衣三幕近景 20 步终版，保留自然肤质、胶片颗粒与发丝物理动态。',
    descEn: 'Three-beat 20-step close-up pipeline preserving skin grain and fluid hair physics.',
  },
  {
    code: '09 · V2V POLISH',
    titleZh: '4.5 秒 HD 20 步画质精修',
    titleEn: '4.5s HD V2V Refinement',
    descZh: '二次 V2V 重制拉升毛孔细节、睫毛锐度与微表情丝滑度，直出 4K 成片。',
    descEn: 'Second-pass V2V refinement lifting skin detail and motion fluidity for 4K delivery.',
  },
]

const FAQ_ITEMS = [
  {
    qZh: '这套数字人管线核心依赖哪些模型？',
    qEn: 'Which models power this digital human pipeline?',
    aZh: '全部运行在本地 ComfyUI：统一采用 qwen3vl_32b_minimax_h3 作为多模态编码器，配合 minimax_h3_image（生图定妆）、minimax_h3_ref2va（参考生视频）与 4 步 Turbo LoRA（快速抽卡）。',
    aEn: 'Everything runs locally in ComfyUI with qwen3vl_32b_minimax_h3 as the unified encoder, paired with minimax_h3_image, minimax_h3_ref2va, and the 4-step Turbo LoRA.',
  },
  {
    qZh: '为什么一定要先做「多参考换装定妆」，而不是直接图生视频？',
    qEn: 'Why lock face and outfit in an image step before video generation?',
    aZh: '把换脸、换装和动态全部压给视频模型极易引发身份漂移与服装残影。先在 1344×2400 图像阶段焊死锚点关键帧，视频阶段的稳定度会显著跃升。',
    aEn: 'Forcing a video model to swap face, swap outfit, and animate at once causes drift and ghosting. Locking high-res anchor frames first keeps identity rock solid.',
  },
  {
    qZh: '如何防止从近景切到全身远景时脸部变形？',
    qEn: 'How do you prevent facial distortion when cutting to full-body shots?',
    aZh: '将 9 秒成片拆分为前段近景互动与后段低机位全身两段独立 HD 20 步生成，后段单独注入全身锚点关键帧，彻底规避景别突变带来的五官崩坏。',
    aEn: 'Split the cut into two dedicated 20-step HD passes—close-up interaction and low-angle full-body—injecting a dedicated full-body keyframe for the second pass.',
  },
  {
    qZh: '480p 三卡并行抽卡能节省多少试错成本？',
    qEn: 'How much time does 480p 3-way parallel Turbo sampling save?',
    aZh: '480p + 4 步 Turbo LoRA 单次生成耗时极短，三路 RandomNoise 并行一次即可对比 3 组表情与步态，确认种子后再升 768×1344 20 步精修，大幅减少无效算力浪费。',
    aEn: 'Running 480p with 4-step Turbo LoRA across 3 parallel seeds lets you validate motion and proportions in a fraction of the time before committing 20-step HD compute.',
  },
  {
    qZh: '成片交付前如何做画质与一致性验收？',
    qEn: 'How do you QA final 4K video deliverables?',
    aZh: '每条 2160×3840 4K 成片都会自动生成 12 帧平铺接触表（Contact Sheet），一眼即可排查手指畸变、耳饰漂移、肤色跳变或背景杂乱文字。',
    aEn: 'Every 2160×3840 4K render produces an automated 12-frame contact sheet so any hand, accessory, skin-tone, or background artifact is caught immediately.',
  },
]

const SOLUTION_ICONS = [Layers, Shield, Sparkles, Cpu, Network, BookOpen, Compass, Code2, Terminal]

export function HomePage() {
  const { lang, t, formatDate, minutesRead } = useI18n()
  const posts = usePosts()

  const [bannerOpen, setBannerOpen] = useState(true)
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0)

  if (posts.isPending) return <HomeSkeleton />
  if (posts.isError) return <div className="page-status">{t('loadError')}</div>

  const featured = posts.data.items[0]

  return (
    <div className="page n-home">
      {/* ===== Floating Announcement Pill (1:1 Native Security Top Pill) ===== */}
      {bannerOpen && featured ? (
        <div className="n-announce-bar">
          <div className="n-announce-pill">
            <button
              className="n-announce-close"
              aria-label={lang === 'zh' ? '关闭公告' : 'Dismiss'}
              onClick={() => setBannerOpen(false)}
            >
              <X size={13} />
            </button>
            <Link className="n-announce-link" to={`/posts/${featured.slug}`}>
              <span className="n-announce-main">{featured.title}</span>
              <span className="n-announce-sub">
                {lang === 'zh' ? '阅读拆解' : 'Read Breakdown'} <ChevronRight size={13} />
              </span>
            </Link>
          </div>
        </div>
      ) : null}

      {/* =================================================================== */}
      {/* DARK ZONE: WebGL Corner Ripples + Hero + Shift + Recessed M Bridge   */}
      {/* =================================================================== */}
      <div className="n-dark-zone" id="dark-narrative-zone">
        <div className="n-sticky-bg" aria-hidden="true">
          <TopographicCanvas />
        </div>

        {/* Section 0: Hero (Exact Native Security Center-Left Alignment) */}
        <section className="n-hero" aria-labelledby="home-hero-title">
          <div className="n-container n-hero-inner">
            <div className="n-hero-stack">
              <h1 id="home-hero-title" className="n-hero-h1">
                {lang === 'zh' ? (
                  <>
                    可控数字人。
                    <br />
                    为 AI 时代而生。
                  </>
                ) : (
                  <>
                    Digital Humans.
                    <br />
                    Built for the AI era.
                  </>
                )}
              </h1>
              <p className="n-hero-lead">
                {lang === 'zh'
                  ? '基于 ComfyUI 与 MiniMaxH3 的电影级数字人管线：从多参考换装定妆到 4K 实拍质感视频，用工程确定性取代抽卡运气。'
                  : 'A cinema-grade digital human pipeline on ComfyUI & MiniMaxH3—turning multi-reference identity lock into deterministic 4K video.'}
              </p>
              <div className="n-cta-row">
                <span className="n-btn-frame is-primary">
                  <Link className="btn-primary" to={featured ? `/posts/${featured.slug}` : '/articles'}>
                    {lang === 'zh' ? '阅读全流程拆解' : 'READ THE PIPELINE'}
                  </Link>
                </span>
                <span className="n-btn-frame">
                  <a className="btn-outline" href="#workflow-grid">
                    {lang === 'zh' ? '探索 9 套工作流' : 'EXPLORE WORKFLOWS'}
                  </a>
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Section 1: Concise Dark Editorial Shift (Centered H2 + 2-Col Pillars) */}
        <section className="n-shift">
          <div className="n-container n-shift-inner">
            <h2 className="n-shift-h2">
              {lang === 'zh' ? (
                <>
                  从「抽盲盒」走向工程化管线势在必行。
                  <br />
                  4K 长镜头一致性让它更加迫切。
                </>
              ) : (
                <>
                  The shift from prompting to pipelines was inevitable.
                  <br />
                  4K consistency makes it urgent.
                </>
              )}
            </h2>
            <div className="n-shift-grid">
              <div className="n-shift-col">
                <div className="n-shift-icon">
                  <Zap size={18} />
                </div>
                <h3>{lang === 'zh' ? '三秒一变脸，毁掉所有沉浸感' : 'Identity drift breaks every shot'}</h3>
                <p>
                  {lang === 'zh'
                    ? '先在图像阶段用多参考节点焊死原颜五官与穿搭细节，再把动作验证与 20 步精修分层执行，才能让每一帧都像同一位真人实拍。'
                    : 'Lock face and outfit in high-resolution anchor frames first, then separate motion screening from 20-step refinement so every frame stays consistent.'}
                </p>
              </div>
              <div className="n-shift-col">
                <div className="n-shift-icon">
                  <Shield size={18} />
                </div>
                <h3>{lang === 'zh' ? '景别一切换，细节就容易崩坏' : 'Camera cuts expose every artifact'}</h3>
                <p>
                  {lang === 'zh'
                    ? '先用 480p 4 步 Turbo LoRA 三卡并行高速筛动态，再用 HD 双段防远景变形与二次 V2V 精修，把算力精准花在刀刃上。'
                    : 'Screen motion rapidly with 480p 4-step Turbo LoRA across 3 parallel branches, then commit 20-step dual-pass HD refinement where fidelity counts.'}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Recessed M Logo Cutout Bridge (Dark -> Light #FAFAFA) */}
        <div className="n-cutout-bridge" aria-hidden="true">
          <div className="n-cutout-plate">
            <div className="n-cutout-emblem">
              <svg viewBox="0 0 64 64" fill="none">
                <path d="M8 52V14.5C8 13.1 9.1 12 10.5 12H20.2L32 32.8L25.6 43.8L17.6 29.2V52H8Z" fill="#fafafa" />
                <path d="M32 32.8L43.8 12H53.5C54.9 12 56 13.1 56 14.5V52H46.4V29.2L35.2 48.8L32 43.8V32.8Z" fill="#fafafa" />
                <path d="M26.6 45.2L32 35.8L37.4 45.2L32 53.6L26.6 45.2Z" fill="#599678" />
              </svg>
            </div>
          </div>
          <svg className="n-cutout-wave" viewBox="0 0 1440 88" preserveAspectRatio="none">
            <path d="M0 0 L1440 0 L1440 36 Q1080 88 720 62 T0 76 Z" fill="#111111" />
            <path d="M0 72 Q360 32 720 58 T1440 34" stroke="#e0e0e0" strokeWidth="1" fill="none" />
          </svg>
        </div>
      </div>

      {/* =================================================================== */}
      {/* LIGHT EDITORIAL CANVAS (#FAFAFA): Matrix + Breakdown + 3x3 + FAQ     */}
      {/* =================================================================== */}
      <div className="n-light-zone" id="light-content-start">
        {/* Section 2: 5+7 Engineering Pipeline Matrix */}
        <section className="n-section n-enforcement">
          <div className="n-container">
            <div className="n-section-intro">
              <h2 className="n-h1">
                {lang === 'zh'
                  ? '贯穿定妆、抽卡、精修与 4K 质检的数字人工程栈'
                  : 'Deterministic craft across every layer of digital human production'}
              </h2>
              <p className="n-lead">
                {lang === 'zh'
                  ? '基于本地 ComfyUI 与 MiniMaxH3 生态，将身份锁定、并行筛片、防远景变形与 15 秒纯近景精修沉淀为 5 层标准化管线。'
                  : 'Built on local ComfyUI and MiniMaxH3, turning identity lock, parallel screening, dual-pass HD, and 4K QA into a 5-layer pipeline.'}
              </p>
            </div>

            <div className="n-matrix">
              {STACK_LAYERS.map((layer) => (
                <div className="n-matrix-row" key={layer.id}>
                  <div className="n-matrix-left">
                    <span className="n-matrix-dot" aria-hidden="true" />
                    <span className="n-matrix-badge">
                      <Layers size={15} />
                    </span>
                    <span className="n-matrix-name">{lang === 'zh' ? layer.nameZh : layer.nameEn}</span>
                  </div>
                  <div className="n-matrix-right">
                    <CheckCircle2 className="n-matrix-check" size={18} />
                    <div>
                      <div className="n-matrix-statement">
                        {lang === 'zh' ? layer.statementZh : layer.statementEn}
                      </div>
                      <div className="n-matrix-desc">{lang === 'zh' ? layer.descZh : layer.descEn}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 3: 8+4 Featured Digital Human Breakdown + Forest Green Card */}
        {featured ? (
          <section className="n-section n-breakdown" id="featured-writing">
            <div className="n-container">
              <h2 className="n-h1 n-breakdown-h2">
                {lang === 'zh'
                  ? '把每一次数字人生成实践，沉淀为可复现的工程蓝图'
                  : 'Turn every digital human production into a reusable blueprint'}
              </h2>

              <div className="n-breakdown-grid">
                <div className="n-breakdown-main">
                  <div className="n-mono-eyebrow">
                    {lang === 'zh'
                      ? `深度实战文章 · 发布于 ${formatDate(postDate(featured))} · ${minutesRead(readingMinutes(featured))}`
                      : `FEATURED BREAKDOWN · ${formatDate(postDate(featured))} · ${minutesRead(readingMinutes(featured))}`}
                  </div>
                  <h3 className="n-h3">{featured.title}</h3>
                  <p className="n-breakdown-excerpt">{featured.excerpt}</p>

                  {featured.coverUrl ? (
                    <Link className="n-qa-preview" to={`/posts/${featured.slug}`}>
                      <img src={featured.coverUrl} alt={featured.coverAlt} />
                    </Link>
                  ) : null}

                  <div className="n-breakdown-foot">
                    <Link className="btn-outline" to={`/posts/${featured.slug}`}>
                      {lang === 'zh' ? '阅读完整技术拆解' : 'READ THE FULL BREAKDOWN'}
                    </Link>
                  </div>
                </div>

                <div className="n-breakdown-green">
                  <svg className="n-green-topo" viewBox="0 0 360 480" fill="none" aria-hidden="true">
                    <path d="M-20 80 Q140 20 260 120 T390 190" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
                    <path d="M-20 150 Q160 90 280 190 T390 270" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
                    <path d="M-20 230 Q180 170 290 270 T390 350" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
                    <path d="M-20 310 Q160 260 270 360 T390 430" stroke="rgba(255,255,255,0.10)" strokeWidth="1" />
                  </svg>
                  <div className="n-breakdown-green-inner">
                    <div className="n-green-stat">09</div>
                    <h3 className="n-h3">
                      {lang === 'zh'
                        ? '9 套可复现的 ComfyUI 工作流与 4K 实拍抽检'
                        : '9 reproducible ComfyUI workflows & 4K QA sheets'}
                    </h3>
                    <p>
                      {lang === 'zh'
                        ? '涵盖多参考换装定妆、480p 三卡并行抽卡、16 步零重影对比、双段防远景变形与 15 秒纯近景精修。'
                        : 'Covering multi-ref keyframing, 480p parallel Turbo sampling, 16-step zero-ghosting, dual-pass HD, and 15s close-ups.'}
                    </p>
                    <Link className="n-dark-cta-btn" to={`/posts/${featured.slug}`}>
                      {lang === 'zh' ? '立即查看全文' : 'EXPLORE FULL GUIDE'}
                      <ChevronRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
        ) : null}

        {/* Section 4: 3x3 Borderless ComfyUI Workflows Grid (Native "All Solutions" Grid) */}
        <section className="n-section n-solutions" id="workflow-grid">
          <div className="n-container">
            <div className="n-all-solutions-head">
              <div>
                <h2 className="n-h2">
                  {lang === 'zh' ? '9 套 ComfyUI 实战工作流一览' : 'All 9 ComfyUI Workflows'}
                </h2>
                <p className="n-lead" style={{ marginTop: 10 }}>
                  {lang === 'zh'
                    ? '从 01 换装生图到 09 V2V 精修，每个节点文件对应管线中的一个确定性目标。'
                    : 'From 01 keyframing to 09 V2V polish, each workflow solves one deterministic production goal.'}
                </p>
              </div>
              {featured ? (
                <Link className="btn-outline" to={`/posts/${featured.slug}`}>
                  {lang === 'zh' ? '阅读全文' : 'FULL ARTICLE'}
                </Link>
              ) : null}
            </div>
            <div className="n-solutions-grid">
              {WORKFLOW_SOLUTIONS.map((wf, idx) => {
                const Icon = SOLUTION_ICONS[idx % SOLUTION_ICONS.length]
                return (
                  <div className="n-solution-item" key={wf.code + wf.titleEn}>
                    <div className="n-solution-icon">
                      <Icon size={17} />
                    </div>
                    <div className="n-solution-meta">{wf.code}</div>
                    <h3 className="n-solution-title">{lang === 'zh' ? wf.titleZh : wf.titleEn}</h3>
                    <p className="n-solution-desc">{lang === 'zh' ? wf.descZh : wf.descEn}</p>
                    <Link className="n-micro-btn" to={featured ? `/posts/${featured.slug}` : '/articles'}>
                      {lang === 'zh' ? '查看拆解' : 'LEARN MORE'} <ChevronRight size={13} />
                    </Link>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Section 5: Centered 720px FAQ Accordion */}
        <section className="n-section n-faq">
          <div className="n-faq-inner">
            <h2 className="n-h3 n-faq-title">
              {lang === 'zh' ? '常见问题' : 'Frequently Asked Questions'}
            </h2>
            <div className="n-faq-list">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqIdx === idx
                return (
                  <div className={`n-faq-item${isOpen ? ' is-open' : ''}`} key={item.qEn}>
                    <button
                      type="button"
                      className="n-faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    >
                      <span>{lang === 'zh' ? item.qZh : item.qEn}</span>
                      <ChevronDown size={17} className="n-faq-chevron" />
                    </button>
                    {isOpen ? (
                      <div className="n-faq-panel">
                        <p>{lang === 'zh' ? item.aZh : item.aEn}</p>
                      </div>
                    ) : null}
                  </div>
                )
              })}
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export function Timeline({ items }: { items: ProfileExperience[] }) {
  return (
    <div className="timeline">
      {items.map((item, index) => (
        <div className="timeline-row" key={index}>
          <div className="timeline-year">{item.period.match(/\d{4}/)?.[0] ?? item.period}</div>
          <div className="timeline-rail" />
          <div className="timeline-body">
            <div className="timeline-title">
              {item.role}
              {item.org ? ` · ${item.org}` : ''}
            </div>
            <div className="timeline-text">{item.description}</div>
          </div>
        </div>
      ))}
    </div>
  )
}
