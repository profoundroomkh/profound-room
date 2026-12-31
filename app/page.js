import Header from '../components/Header'
import HomeHero from '../components/HomeHero'
import HomeIntro from '../components/HomeIntro'
import NewYearFireworks from '../components/NewYearFireworks'
import ScrollReveal from '../components/ScrollReveal'
import TherapistDirectory from '../components/TherapistDirectory'
import HomepageLowerSection from '../components/HomepageLowerSection'
import { homepageFaqs, HomepageFooter } from '../components/HomepageLowerSection'
import PricingSection from '../components/PricingSection'
import { loadBookingSchedule } from '../lib/bookingSchedule'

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
  alternateName: ['深遇', '深玉', '深裕', '申寓', '伸寓', '深慾', '深寓SPA', '深寓按摩'],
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

export default async function Home() {
  const initialScheduleFeed = await loadBookingSchedule()
  return (
    <>
      <Header />
      <main
        id="main"
        style={{
          backgroundColor: '#131313',
          color: '#e8dfd2',
          minHeight: '100vh',
          fontFamily: 'serif',
        }}
      >
        <NewYearFireworks />
        <HomeIntro />
        <TherapistDirectory initialScheduleFeed={initialScheduleFeed} />
        <PricingSection />
        <HomepageLowerSection />

        <ScrollReveal as="section" style={{ '--reveal-distance': '24px' }}>
          <div
            style={{
              maxWidth: '1100px',
              margin: '0 auto',
              padding: '80px 24px 100px',
            }}
          >
            <h2
              style={{
                fontSize: '36px',
                fontWeight: 300,
                marginBottom: '24px',
                color: '#e8dfd2',
              }}
            >
              高雄 Gay SPA 與男士按摩服務
            </h2>

            <p
              style={{
                color: '#c9b8aa',
                lineHeight: '2',
                fontSize: '17px',
              }}
            >
              PROFOUND ROOM 深寓接受預約需求，協助客人與合作師傅完成媒合及派單；服務內容涵蓋高雄預約制 Gay SPA、男士按摩、精油舒壓與深層放鬆。
              <br /><br />
              另有直男按摩與直男同志按摩專屬方案，價格與一般師傅不同，預約前請先確認價目。
              <br /><br />
              深寓無固定實體店面，服務範圍以高雄市三民區及高雄車站步行約 3 分鐘可達的周邊為主；依預約需求安排到府或協調租借附近外部場地。實際位置請先透過官方 LINE 客服確認，收到確認後再前往。
              <br /><br />
              如果你正在尋找高雄 Gay SPA、高雄男士按摩、高雄同志按摩或高雄預約制 SPA，歡迎透過官方 LINE 詢問師傅、時段與服務地點安排。
              <br /><br />
              服務亦依師傅班表支援屏東市區與台南市區：ALPHA 可於屏東市區及高雄預約，Odin 可於台南市區及高雄預約。非高雄地區僅提供外出到府服務；到府距離依服務地區分別以高雄車站、屏東車站或台南車站為起點計算。車站僅為距離計算起點，並非固定服務地址，請先透過官方 LINE 確認時段與安排。
            </p>
          </div>
        </ScrollReveal>

        <HomeHero />

        <HomepageFooter />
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
