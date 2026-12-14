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
//
// The visually-hidden section below mirrors the text content of the magic
// event page (therapists, prices, location, booking) so search engines and
// screen readers get the same information sighted visitors see in the iframe.
const srOnly = {
  position: 'absolute',
  width: '1px',
  height: '1px',
  padding: 0,
  margin: '-1px',
  overflow: 'hidden',
  clip: 'rect(0, 0, 0, 0)',
  whiteSpace: 'nowrap',
  border: 0,
}

export default function Home() {
  return (
    <>
      <main style={{ margin: 0, padding: 0, height: '100dvh', overflow: 'hidden', backgroundColor: '#1a0f0a' }}>
        <section style={srOnly} aria-label="深寓 PROFOUND ROOM 服務介紹">
          <h1>深寓 PROFOUND ROOM｜高雄同志按摩 Gay SPA｜直男按摩與男士放鬆空間</h1>
          <p>
            PROFOUND ROOM 深寓提供高雄預約制同志按摩 Gay SPA、男士按摩、直男按摩與男士放鬆服務。
            主要服務範圍為高雄市三民區及高雄車站步行約 3 分鐘可達的周邊；深寓無固定實體店面，
            依預約需求安排到府或協調租借附近外部場地，實際位置請先透過官方 LINE 客服確認。
            服務亦依師傅班表支援屏東市區與台南市區到府：ALPHA 可於屏東市區及高雄預約，
            Odin 可於台南市區及高雄預約，非高雄地區僅提供外出到府服務。
          </p>
          <h2>師傅陣容</h2>
          <p>
            深寓目前有 19 位合作師傅：Jeph／哲夫、Dylan／迪倫、Owen／歐文、Manson／曼森、
            Lucian／路西恩、Oni／歐尼、Kai／凱、Milo／米洛、Hugo／雨果、Noah／諾亞、
            Odin／奧丁、Andy／安迪、Hale／海爾、Ansel／安索、Raven／雷文、Max／麥斯、
            Alan／艾倫、Alpha／阿法、Rex／雷克斯。官網首頁可翻牌查看每位師傅的照片、身材資料與本週班表。
          </p>
          <h2>100 分鐘按摩方案與價格</h2>
          <p>
            一般 100 分鐘基本服務包含指壓、油壓、體推與機能保養。不指定師傅 NT$2,000；
            一般指定師傅 NT$2,200；直男師傅（直男按摩與直男同志按摩專屬方案）NT$2,700；
            雙手聯彈方案（兩位師傅同時服務）NT$4,000。加時每 30 分鐘 NT$500；
            夜間服務 22:30–23:59 加收 NT$300、00:00 後加收 NT$500。
            提前一天預約折抵 NT$100，優惠僅可擇一使用。
          </p>
          <h2>預約方式</h2>
          <p>
            深寓採完全預約制，不接受未經確認的現場到訪。預約流程：加入官方 LINE、
            提供希望日期與時段、客服確認師傅與時段、取得服務地點安排。
            高雄同志按摩多少錢、第一次預約男士按摩如何開始、台南屏東能否到府等常見問題，
            可於官網常見問題頁面查看，或直接透過官方 LINE 詢問。
          </p>
        </section>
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
