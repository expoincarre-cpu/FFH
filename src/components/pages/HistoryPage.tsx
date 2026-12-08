import type { Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import { getGroup } from '@/lib/cms'
import type { StageId } from '@/content/types'
import { PageHero } from '@/components/ui/PageHero'
import { GroupNav } from '@/components/group/GroupNav'
import { HistorySlider } from '@/components/group/HistorySlider'

/** Illustration per stage of the chain (real photo for Sofalim, scene renders elsewhere). */
const stageImage: Partial<Record<StageId, string>> = {
  nutrition: '/media/sofalim-aerial.webp',
  hatchery: '/media/activities/hatchery.webp',
  farming: '/media/activities/farming.webp',
  transformation: '/media/activities/processing.webp',
}

export async function HistoryPage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale)
  const group = await getGroup()

  return (
    <>
      <PageHero eyebrow={dict.nav.group} title={dict.group.historyTitle} lead={dict.group.historyLead} />
      <GroupNav locale={locale} dict={dict} current="history" />
      <section className="section">
        <div className="container">
          <HistorySlider
            slides={group.story.map((c) => ({
              id: c.id,
              period: c.period,
              title: c.title[locale],
              heading: c.heading[locale],
              body: c.body[locale],
              image: c.media?.src ?? (c.stage ? stageImage[c.stage] : '/media/home/aerial.webp'),
            }))}
            labels={{
              prev: locale === 'fr' ? 'Étape précédente' : 'Previous',
              next: locale === 'fr' ? 'Étape suivante' : 'Next',
              timeline: locale === 'fr' ? 'Frise chronologique' : 'Timeline',
            }}
          />
        </div>
      </section>
    </>
  )
}
