import { homepageFaqs } from '../components/HomepageLowerSection'

export const dynamic = 'force-dynamic'
export const revalidate = 0

// Design reminder: preserve Profound Room's restrained black-and-warm-gold identity;
// the therapist directory uses controlled motion and explicit booking states.
export const metadata = {
  title: '深寓 PROFOUND ROOM｜高雄同志按摩 Gay SPA｜直男按摩與男士放鬆空間',
  description:
    'PROFOUND ROOM 深寓提供高雄預約制同志按摩 Gay SPA、男士按摩、直男按摩與直男同志按摩專屬方案，也服務屏東市來客；無固定實體店面，依需求安排到府或臨時外部場地。',
  alternates: { canonical: 'https://profoundroom.com/' },
}

const homepageFaqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: homepageFaqs.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: answer,
    },
  })),
}

const homepageServiceSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'PROFOUND ROOM 深寓',
  url: 'https://profoundroom.com/',
  description:
    '高雄預約制同志按摩 Gay SPA、男士按摩、直男按摩與男士放鬆服務。',
  areaServed: [
    { '@type': 'AdministrativeArea', name: '高雄市三民區' },
    { '@type': 'City', name: '高雄' },
    { '@type': 'City', name: '屏東' },
    { '@type': 'City', name: '台南' },
  ],
  availableLanguage: ['Chinese'],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: '深寓 100 分鐘服務方案',
    itemListElement: [
      { '@type': 'Offer', name: '不指定師傅｜100 分鐘', priceCurrency: 'TWD', price: '2000' },
      { '@type': 'Offer', name: '一般指定師傅｜100 分鐘', priceCurrency: 'TWD', price: '2200' },
      { '@type': 'Offer', name: '直男師傅｜100 分鐘', priceCurrency: 'TWD', price: '2700' },
      { '@type': 'Offer', name: '雙手聯彈方案｜100 分鐘', priceCurrency: 'TWD', price: '4000' },
    ],
  },
}

// One-month magic-card event homepage. The previous homepage is preserved in
// app/old-homepage-backup.txt and in git history; restore it to revert.
export default function Home() {
  return (
    <>
      <main style={{ margin: 0, padding: 0, height: '100dvh', overflow: 'hidden', backgroundColor: '#1a0f0a' }}>
        <iframe
          src="/magic-event.html"
          title="深寓 PROFOUND ROOM 魔法牌活動首頁"
          style={{ display: 'block', width: '100%', height: '100%', border: 0 }}
        />
      </main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homepageFaqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homepageServiceSchema) }}
      />
    </>
  )
}
