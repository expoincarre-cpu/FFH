import Link from 'next/link'
import type { Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import { href } from '@/i18n/routes'
import { getArticles, getChainBusinesses, getGroup, getStages, getVerticals } from '@/lib/cms'
import { Counter } from '@/components/ui/Counter'
import { Lines } from '@/components/ui/Lines'
import { ArticleCard } from '@/components/ui/ArticleCard'
import { CompanyLogo } from '@/components/ui/CompanyLogo'

/** Full-bleed photographic background for a homepage section. */
function Backdrop({ src, position = 'center' }: { src: string; position?: string }) {
  return (
    <div className="hs__bg" aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" style={{ objectPosition: position }} data-parallax="0.08" />
    </div>
  )
}

/** Homepage photography per activity (farming shows turkeys and broilers side by side). */
const activityPhotos: Record<string, { src: string; position?: string }[]> = {
  'animal-nutrition': [{ src: '/media/home/site.webp', position: 'center 45%' }],
  hatchery: [{ src: '/media/home/chicks.webp', position: 'center 60%' }],
  farming: [
    { src: '/media/home/turkeys.webp', position: 'center 40%' },
    { src: '/media/home/broilers.webp', position: 'center 50%' },
  ],
  processing: [{ src: '/media/home/processing.webp', position: 'center' }],
}

/**
 * Simple homepage: one section per topic, each over a full-bleed image.
 * Content source: client spreadsheet "Contenu site web FFH" — HOME PAGE sheet.
 * The animated 3D homepage lives at `/experience`.
 */
export async function HomePage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale)
  const h = dict.home
  const [group, stages, verticals, businesses, articles] = await Promise.all([
    getGroup(),
    getStages(),
    getVerticals(),
    getChainBusinesses(),
    getArticles(),
  ])

  return (
    <div className="home-simple">
      {/* HERO */}
      <section className="hs hs--hero" aria-labelledby="hero-title">
        <Backdrop src="/media/sofalim-aerial.webp" position="center 40%" />
        <div className="container hs__inner">
          <p className="label">{h.heroEyebrow}</p>
          <Lines as="h1" id="hero-title" lines={h.heroTitle} className="display display--hero" />
          <p className="lead">{group.ambition[locale]}</p>
          <div className="hs__actions">
            <Link href={href(locale, 'group')} className="btn btn--light">
              {h.heroCta} <span aria-hidden="true">→</span>
            </Link>
            <Link href={href(locale, 'ecosystem')} className="btn btn--outline-light">
              {dict.nav.ecosystem} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* LE GROUPE */}
      <section className="hs hs--plain" aria-labelledby="group-title">
        <div className="container hs__inner hs__inner--split">
          <div>
            <p className="label">{dict.nav.group}</p>
            <h2 className="display display--l" id="group-title">
              {h.groupTitle}
            </h2>
          </div>
          <div className="hs__text">
            {group.about[locale].map((p) => (
              <p key={p}>{p}</p>
            ))}
            <p className="hs__ambition">{group.model.lead[locale]}</p>
            <Link href={href(locale, 'group')} className="link-arrow">
              {dict.common.discover} →
            </Link>
          </div>
        </div>
      </section>

      {/* LA FILIÈRE — one photographic section per activity */}
      {verticals.map((v) => {
        const stage = stages.find((s) => s.id === v.stages[0])
        const companies = businesses.filter((b) => b.vertical === v.id)
        const photos = activityPhotos[v.id] ?? (v.image ? [{ src: v.image.src }] : [])
        return (
          <section className="hs hs--stage" key={v.id} aria-labelledby={`stage-${v.id}`}>
            {photos.length > 1 ? (
              <div className="hs__bg hs__bg--split" aria-hidden="true">
                {photos.map((ph) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={ph.src} src={ph.src} alt="" style={{ objectPosition: ph.position ?? 'center' }} />
                ))}
              </div>
            ) : (
              photos[0] && <Backdrop src={photos[0].src} position={photos[0].position} />
            )}
            <div className="container hs__inner hs__inner--split hs-stage">
              <div className="hs-stage__head">
                {stage && <p className="label">{stage.verb[locale]}</p>}
                <h2 className="display display--l" id={`stage-${v.id}`}>
                  {v.name[locale]}
                </h2>
                <p className="lead">{v.description[locale]}</p>
              </div>
              <div className="hs__text hs-stage__body">
                {stage && !stage.description[locale].includes(v.description[locale]) && <p>{stage.description[locale]}</p>}
                {stage && (
                  <p className="hs-stage__metric">
                    <Counter figure={stage.metric} locale={locale} className="hs-stage__value" />
                    <span className="hs-stage__unit">
                      {stage.metric.unit[locale]} <span>{stage.metric.label[locale]}</span>
                    </span>
                  </p>
                )}
                {companies.length > 0 && (
                  <ul className="hs-stage__companies">
                    {companies.map((b) => (
                      <li key={b.slug}>
                        <Link href={href(locale, 'business', { slug: b.slug })} aria-label={b.name}>
                          <CompanyLogo business={b} locale={locale} size="m" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
                <Link href={href(locale, 'business', { slug: v.slug[locale] })} className="btn btn--outline-light">
                  {dict.ecosystem.explore} <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </section>
        )
      })}

      {/* NOS ENGAGEMENTS */}
      <section className="hs hs--plain" aria-labelledby="commitments-title">
        <div className="container hs__inner">
          <h2 className="display display--l" id="commitments-title">
            {h.commitmentsTitle}
          </h2>
          <ul className="hs-commitments">
            {group.commitments.map((c) => (
              <li key={c.id}>
                <h3>{c.title[locale]}</h3>
                <p>{c.body[locale]}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* NOS CHIFFRES CLÉS */}
      <section className="hs hs--plain hs--figures" aria-labelledby="figures-title">
        <div className="container hs__inner">
          <h2 className="display display--l" id="figures-title">
            {h.figuresTitle2}
          </h2>
          <ul className="figures-grid hs-figures">
            {group.figures.map((f) => (
              <li className="figure" key={f.id}>
                <Counter figure={f} locale={locale} className="figure__value" />
                <span className="figure__unit">{f.unit[locale]}</span>
                <span className="figure__label">{f.label[locale]}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ACTUALITÉS */}
      <section className="section section--news" aria-labelledby="news-title">
        <div className="container">
          <div className="section-row">
            <div>
              <p className="label">{h.newsEyebrow}</p>
              <h2 className="display display--l" id="news-title">
                {h.newsTitle}
              </h2>
            </div>
            <Link href={href(locale, 'news')} className="link-arrow">
              {dict.common.allNews} →
            </Link>
          </div>
          <div className="news-grid news-grid--3">
            {articles.slice(0, 3).map((a) => (
              <ArticleCard key={a.slug[locale]} article={a} locale={locale} dict={dict} />
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="hs hs--contact" aria-labelledby="contact-title">
        <Backdrop src="/media/sofalim-aerial.webp" position="center 60%" />
        <div className="container hs__inner hs__inner--split">
          <div>
            <p className="label">{h.contactTitle}</p>
            <h2 className="display display--l" id="contact-title">
              {group.legalName}
            </h2>
          </div>
          <div className="hs__text">
            <p>{group.headquarters.address[locale]}</p>
            <p>{h.contactLead}</p>
            <Link href={href(locale, 'contact')} className="btn btn--light">
              {dict.nav.cta} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
