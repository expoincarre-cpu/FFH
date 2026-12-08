import Link from 'next/link'
import type { Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import { href } from '@/i18n/routes'
import { getArticles, getChainBusinesses, getGroup, getVerticals } from '@/lib/cms'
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

/**
 * Simple homepage: one section per topic, each over a full-bleed image.
 * Content source: client spreadsheet "Contenu site web FFH" — HOME PAGE sheet.
 * The animated 3D homepage lives at `/experience`.
 */
export async function HomePage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale)
  const h = dict.home
  const [group, verticals, businesses, articles] = await Promise.all([getGroup(), getVerticals(), getChainBusinesses(), getArticles()])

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
      <section className="hs" aria-labelledby="group-title">
        <Backdrop src="/media/home/aerial.webp" />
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
            <p className="hs__ambition">{group.ambition[locale]}</p>
            <Link href={href(locale, 'group')} className="link-arrow">
              {dict.common.discover} →
            </Link>
          </div>
        </div>
      </section>

      {/* NOTRE MODÈLE INTÉGRÉ */}
      <section className="hs" aria-labelledby="model-title">
        <Backdrop src="/media/activities/farming.webp" />
        <div className="container hs__inner">
          <p className="label">{h.modelEyebrow}</p>
          <h2 className="display display--l" id="model-title">
            {h.modelTitle2}
          </h2>
          <p className="lead">{group.model.lead[locale]}</p>
          <ol className="hs-chain">
            {group.model.steps.map((step) => (
              <li key={step.title.fr}>
                <strong>{step.title[locale]}</strong>
                <span>{step.text[locale]}</span>
              </li>
            ))}
          </ol>
          <div className="hs-benefits">
            <p className="label">{h.benefitsTitle}</p>
            <ul>
              {group.model.benefits[locale].map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* NOS ACTIVITÉS */}
      <section className="hs" aria-labelledby="activities-title">
        <Backdrop src="/media/home/dusk.webp" />
        <div className="container hs__inner">
          <p className="label">{dict.nav.ecosystem}</p>
          <h2 className="display display--l" id="activities-title">
            {h.activitiesTitle}
          </h2>
          <p className="lead">{h.activitiesLead}</p>
          <ul className="hs-activities">
            {verticals.map((v) => (
              <li key={v.id}>
                <Link href={href(locale, 'business', { slug: v.slug[locale] })} className="hs-activity">
                  <span className="hs-activity__media" aria-hidden="true">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {v.image && <img src={v.image.src} alt="" loading="lazy" />}
                  </span>
                  <span className="hs-activity__title">{v.name[locale]}</span>
                  <span className="hs-activity__desc">{v.description[locale]}</span>
                  <span className="hs-activity__logos">
                    {businesses
                      .filter((b) => b.vertical === v.id)
                      .map((b) => (
                        <CompanyLogo key={b.slug} business={b} locale={locale} size="s" />
                      ))}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* NOS ENGAGEMENTS */}
      <section className="hs" aria-labelledby="commitments-title">
        <Backdrop src="/media/activities/hatchery.webp" />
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
      <section className="hs" aria-labelledby="figures-title">
        <Backdrop src="/media/activities/processing.webp" />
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
