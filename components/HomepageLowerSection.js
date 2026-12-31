import Image from 'next/image'
import TrackedLink from './TrackedLink'
import ScrollReveal from './ScrollReveal'
import styles from './HomepageLowerSection.module.css'

const LINE_URL = 'https://line.me/R/ti/p/@637fbbyh'

export const homepageFaqs = [
  {
    question: '高雄下班後去哪裡按摩？',
    answer: '深寓提供預約制男士按摩與 Gay SPA，可依師傅班表安排晚間時段。服務範圍以高雄市三民區及高雄車站周邊為主，請先加官方 LINE 確認師傅、時間與服務地點。',
  },
  {
    question: '高雄同志按摩多少錢？',
    answer: '目前 100 分鐘方案包括：不指定師傅 NT$2,000、一般指定師傅 NT$2,200、直男師傅 NT$2,700，以及雙手聯彈方案 NT$4,000。實際預約前請先透過官方 LINE 確認。',
  },
  {
    question: '直男師傅是什麼？',
    answer: '直男師傅是深寓提供的直男按摩與直男同志按摩專屬方案。直男師傅方案為 100 分鐘 NT$2,700，價格與一般指定師傅不同，請預約前先確認可安排的師傅與時段。',
  },
  {
    question: '雙手聯彈是什麼？',
    answer: '雙手聯彈是兩位師傅同時提供服務的 100 分鐘優惠方案，價格為 NT$4,000。優惠方案不可使用其他折扣，是否能安排需先加官方 LINE 確認。',
  },
  {
    question: '台南、屏東可以到府嗎？',
    answer: '可以依師傅班表安排。非高雄地區僅提供外出到府服務，ALPHA 可支援屏東市區及高雄，Odin 可支援台南市區及高雄；實際時段與可安排範圍請先加官方 LINE 確認。',
  },
  {
    question: '高雄服務地點在哪裡？',
    answer: '深寓無固定實體店面，主要服務範圍為高雄市三民區及高雄車站周邊。高雄地區依預約需求安排到府或協調租借附近外部場地，實際位置須由官方 LINE 客服確認後再前往。',
  },
  {
    question: '高雄車站是深寓的固定地址嗎？',
    answer: '不是。高雄車站只是高雄地區到府距離的計算起點與服務範圍參考，深寓沒有固定實體店面，也不公開未經預約確認的地址。',
  },
  {
    question: '第一次預約男士按摩要怎麼開始？',
    answer: '先加入深寓官方 LINE，點選圖文選單「預約」進入線上預約系統，選好日期、師傅與時段，填資料送出申請。確認後會收到 LINE 確認通知與集合點，提前五分鐘到即可。',
  },
  {
    question: '深寓接受現場直接到訪嗎？',
    answer: '不接受未經確認的現場到訪。深寓接受預約需求，協助客人與合作師傅完成媒合及派單，請先透過官方 LINE 完成日期、時段與地點確認。',
  },
  {
    question: '100 分鐘按摩包含哪些服務？',
    answer: '一般 100 分鐘基本服務項目包含指壓、油壓、體推與機能保養。不同師傅的服務方式與可安排內容可能不同，請預約前透過官方 LINE 確認。',
  },
  {
    question: '不指定師傅方案是多少錢？',
    answer: '不指定師傅方案為 100 分鐘 NT$2,000。此方案不可使用其他優惠，實際可安排時段請先加官方 LINE 詢問。',
  },
  {
    question: '取消或改期預約要怎麼辦？',
    answer: '如需取消或改期，請儘早透過官方 LINE 聯繫客服；若遇突發疾病、交通事故或其他重大緊急狀況，也請主動告知，以便協助安排。',
  },
  {
    question: '深寓怎麼寫？',
    answer: '深寓（PROFOUND ROOM），常有人打成深遇、深玉、深裕、申寓，都是同一家高雄預約制男士按摩。',
  },
]

const journalItems = [
  {
    title: '高雄直男按摩是什麼？方案與預約方式一次看',
    description: '整理直男按摩、直男同志按摩專屬方案、師傅班表與第一次預約流程。',
    href: '/journal/kaohsiung-straight-massage',
  },
  {
    title: '高雄直男按摩價格怎麼算？',
    description: '90 分鐘與 120 分鐘專屬方案、服務內容與預約方式一次了解。',
    href: '/journal/kaohsiung-straight-massage-price',
  },
  {
    title: '第一次直男按摩怎麼預約？',
    description: '從選師傅、看班表到透過 LINE 確認預約的完整流程。',
    href: '/journal/first-straight-massage-booking',
  },
  {
    title: '第一次男士 SPA，會很尷尬嗎？',
    description: '第一次接觸男士 SPA 時，真正擔心的往往是空間是否讓人安心。',
    href: '/journal/first-men-spa-experience',
  },
  {
    title: '男士 SPA 與一般按摩，最大差別是什麼？',
    description: '真正影響體驗的，往往不是按摩本身，而是空間、節奏與沉浸感。',
    href: '/journal/mens-spa-vs-normal-massage',
  },
  {
    title: '高雄 Gay SPA 如何選擇？',
    description: '從預約方式、環境與服務內容，找到適合自己的放鬆空間。',
    href: '/journal/kaohsiung-gay-spa',
  },
]

const environmentPhotos = [
  { src: '/images/gallery-1.jpg', alt: '暖色燈光的按摩療程空間參考照' },
  { src: '/images/gallery-2.jpg', alt: '按摩床與放鬆空間參考照' },
  { src: '/images/gallery-3.jpg', alt: '療程空間植栽與燈光細節參考照' },
  { src: '/images/gallery-4.jpg', alt: '療程用品與柔和燈光細節參考照' },
]

export default function HomepageLowerSection() {
  return (
    <div className={styles.lowerSection}>
      <ScrollReveal
        as="section"
        className={styles.reservationSection}
        id="reservation-flow"
        aria-labelledby="reservation-flow-title"
        style={{ '--reveal-distance': '24px' }}
      >
        <div className={styles.sectionHeading}>
          <p className={styles.eyebrow}>RESERVATION FLOW</p>
          <h2 id="reservation-flow-title">預約流程</h2>
          <p className={styles.sectionLead}>四個步驟，讓第一次來訪也能輕鬆開始。</p>
        </div>

        <ol className={styles.steps}>
          <li>
            <span className={styles.stepNumber}>01</span>
            <strong>加入官方 LINE</strong>
          </li>
          <li>
            <span className={styles.stepNumber}>02</span>
            <strong>點選單「預約」，進入線上預約系統</strong>
          </li>
          <li>
            <span className={styles.stepNumber}>03</span>
            <strong>選日期、師傅與時段，填資料送出申請</strong>
          </li>
          <li>
            <span className={styles.stepNumber}>04</span>
            <strong>收到 LINE 確認通知與集合點，提前五分鐘到</strong>
          </li>
        </ol>

        <figure className={styles.flowGuide}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/booking-flow-guide.svg"
            alt="深寓預約流程圖解：01 加入官方 LINE、02 點選單預約進入線上預約系統、03 選日期師傅與時段填資料送出申請、04 收到 LINE 確認通知與集合點提前五分鐘到"
            width={1600}
            height={900}
            loading="lazy"
          />
        </figure>

        <TrackedLink
          className={styles.outlineCta}
          href="/reservation"
          eventName="reservation_guide_click"
          eventParameters={{ source: 'homepage_reservation_flow' }}
        >
          查看完整預約說明
        </TrackedLink>
      </ScrollReveal>

      <ScrollReveal as="section" className={styles.locationSection} id="location" aria-labelledby="location-title">
        <div className={styles.sectionHeading}>
          <p className={styles.eyebrow}>SERVICE LOCATION</p>
          <h2 id="location-title">服務地點安排</h2>
        </div>

        <div className={styles.locationCard}>
          <div className={styles.locationDetails}>
            <h3>三民區與高雄車站周邊服務範圍</h3>
            <p className={styles.locationRoute}>主要服務範圍為高雄市三民區，包含高雄車站步行約 3 分鐘可達的周邊地帶。</p>
            <p className={styles.locationPrivacy}>深寓無固定實體店面；高雄地區依預約需求安排到府或協調租借附近外部場地，非高雄區僅提供外出到府服務。ALPHA 可於屏東市區與高雄預約；Odin 可於台南市區與高雄預約，實際時段依師傅班表及客服確認。實際位置須先由客服確認，收到確認後再前往。</p>
            <div className={styles.locationLinks}>
              <TrackedLink
                className={styles.textLink}
                href="/journal/pingtung-straight-massage"
                eventName="location_service_area_article_click"
                eventParameters={{ source: 'homepage_location', area: 'pingtung' }}
              >
                屏東市區外出服務說明 <span aria-hidden="true">→</span>
              </TrackedLink>
              <TrackedLink
                className={styles.textLink}
                href="/journal/tainan-city-massage"
                eventName="location_service_area_article_click"
                eventParameters={{ source: 'homepage_location', area: 'tainan' }}
              >
                台南市區外出服務說明 <span aria-hidden="true">→</span>
              </TrackedLink>
            </div>
          </div>
          <div className={styles.environmentGallery} aria-label="療程環境參考照片">
            {environmentPhotos.map((photo) => (
              <div className={styles.environmentPhoto} key={photo.src}>
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 700px) 50vw, 25vw"
                />
              </div>
            ))}
          </div>
          <p className={styles.environmentNote}>
            環境照片僅供場地氛圍參考，非固定營業地址；實際服務地點依預約需求安排。
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal
        as="section"
        className={styles.faqSection}
        id="faq"
        aria-labelledby="faq-title"
        style={{ '--reveal-distance': '24px' }}
      >
        <div className={styles.sectionHeading}>
          <p className={styles.eyebrow}>RESERVATION GUIDE</p>
          <h2 id="faq-title">常見問題</h2>
          <p className={styles.sectionLead}>預約前想先了解的事，都整理在這裡。</p>
        </div>

        <div className={styles.faqList}>
          {homepageFaqs.map((faq, index) => (
            <article className={styles.faqItem} key={faq.question}>
              <h3 className={styles.faqQuestion}>{index + 1}. {faq.question}</h3>
              <p>{faq.answer}</p>
            </article>
          ))}
        </div>

        <TrackedLink
          className={styles.textLink}
          href="/faq"
          eventName="faq_click"
          eventParameters={{ source: 'homepage_faq' }}
        >
          查看完整 FAQ <span aria-hidden="true">→</span>
        </TrackedLink>
      </ScrollReveal>

      <ScrollReveal
        as="section"
        className={styles.journalSection}
        id="journal"
        aria-labelledby="journal-title"
        style={{ '--reveal-distance': '24px' }}
      >
        <div className={styles.sectionHeading}>
          <p className={styles.eyebrow}>JOURNAL</p>
          <h2 id="journal-title">Deep Night Journal</h2>
          <p className={styles.sectionLead}>在進入深寓之前，先讀一點關於放鬆的文字。</p>
        </div>

        <div className={styles.journalGrid}>
          {journalItems.map((item, index) => (
            <TrackedLink
              className={styles.journalCard}
              href={item.href}
              key={item.href}
              eventName="journal_article_click"
              eventParameters={{ source: 'homepage_journal', article: item.href }}
            >
              <span className={styles.journalIndex}>0{index + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <span className={styles.arrow} aria-hidden="true">↗</span>
            </TrackedLink>
          ))}
        </div>

        <TrackedLink
          className={styles.textLink}
          href="/journal"
          eventName="journal_index_click"
          eventParameters={{ source: 'homepage_journal' }}
        >
          前往 Journal／旅程 <span aria-hidden="true">→</span>
        </TrackedLink>
      </ScrollReveal>

    </div>
  )
}

export function HomepageFooter() {
  return (
    <div className={styles.lowerSection}>
      <ScrollReveal
        as="footer"
        className={styles.footer}
        style={{ '--reveal-distance': '18px' }}
      >
        <div className={styles.footerBrand}>
          <Image
            src="/images/profound-logo-symbol.png"
            alt="深寓 PROFOUND ROOM"
            width={64}
            height={68}
          />
          <div>
            <strong>深寓</strong>
            <span>Profound Room</span>
          </div>
        </div>

        <div className={styles.footerActions}>
          <TrackedLink
            href="https://www.instagram.com/profound_room/"
            target="_blank"
            rel="noreferrer"
            eventName="social_click"
            eventParameters={{ platform: 'instagram', source: 'homepage_footer' }}
          >
            Instagram
          </TrackedLink>
          <TrackedLink
            href="https://www.threads.com/@profound_room"
            target="_blank"
            rel="noreferrer"
            eventName="social_click"
            eventParameters={{ platform: 'threads', source: 'homepage_footer' }}
          >
            Threads
          </TrackedLink>
          <TrackedLink
            href={LINE_URL}
            target="_blank"
            rel="noreferrer"
            eventName="reservation_intent"
            eventParameters={{ source: 'homepage_footer' }}
          >
            LINE 立即預約
          </TrackedLink>
          <TrackedLink
            href="mailto:profoundroom.kh@gmail.com"
            eventName="contact_click"
            eventParameters={{ platform: 'email', source: 'homepage_footer' }}
          >
            profoundroom.kh@gmail.com
          </TrackedLink>
          <TrackedLink
            href="/reservation"
            eventName="reservation_guide_click"
            eventParameters={{ source: 'homepage_footer' }}
          >
            預約說明
          </TrackedLink>
        </div>

        <p className={styles.footerNote}>Adults Only｜18+　·　預約制男士按摩與私人放鬆空間</p>
      </ScrollReveal>
    </div>
  )
}
