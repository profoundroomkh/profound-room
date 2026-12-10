import Link from 'next/link'
import Header from '../../components/Header'
import styles from './page.module.css'

const LINE_URL = 'https://line.me/R/ti/p/@637fbbyh'

export const metadata = {
  title: 'Gay Massage in Kaohsiung | PROFOUND ROOM',
  description:
    'Looking for a gay massage in Kaohsiung? PROFOUND ROOM offers appointment-only male massage, gay spa and relaxation services with English booking support.',
  keywords: [
    'gay massage Kaohsiung',
    'Kaohsiung gay spa',
    'male massage Kaohsiung',
    'English booking Kaohsiung massage',
    'LGBTQ friendly massage Kaohsiung',
  ],
  alternates: {
    canonical: 'https://profoundroom.com/en',
    languages: {
      en: 'https://profoundroom.com/en',
      'zh-Hant': 'https://profoundroom.com/',
    },
  },
  openGraph: {
    title: 'Gay Massage in Kaohsiung | PROFOUND ROOM',
    description:
      'Appointment-only gay spa and male massage in Kaohsiung with English booking support for international visitors.',
    url: 'https://profoundroom.com/en',
    siteName: 'PROFOUND ROOM 深寓',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: 'https://profoundroom.com/images/profound-logo-mark.png',
        width: 720,
        height: 911,
        alt: 'PROFOUND ROOM logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gay Massage in Kaohsiung | PROFOUND ROOM',
    description:
      'Appointment-only gay spa and male massage in Kaohsiung with English booking support.',
    images: ['https://profoundroom.com/images/profound-logo-mark.png'],
  },
}

const faqItems = [
  {
    question: 'Do you accept international visitors?',
    answer:
      'Yes. International visitors are welcome. Please contact the official LINE account before booking so we can confirm the date, time, therapist and service arrangement in English.',
  },
  {
    question: 'Is PROFOUND ROOM a walk-in shop?',
    answer:
      'PROFOUND ROOM is appointment-only and does not operate as a fixed walk-in storefront. Please wait for customer service to confirm your appointment and location before visiting.',
  },
  {
    question: 'Where is the service located?',
    answer:
      'In Kaohsiung, the service is arranged around the Sanmin District and the area near Kaohsiung Station according to each booking request. The exact arrangement may be an outcall service or a nearby rented external space. Kaohsiung Station is used as a distance reference point, not a fixed service address.',
  },
  {
    question: 'Can I book an outcall massage outside Kaohsiung?',
    answer:
      'Outside Kaohsiung, service is available as outcall only and depends on therapist availability. Pingtung and Tainan arrangements use Pingtung Station and Tainan Station as distance reference points. Please confirm the available area before booking.',
  },
]

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqItems.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: answer,
    },
  })),
}

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'PROFOUND ROOM 深寓',
  url: 'https://profoundroom.com/en',
  description:
    'Appointment-only gay spa, male massage and relaxation service in Kaohsiung with English booking support.',
  areaServed: [
    { '@type': 'City', name: 'Kaohsiung' },
    { '@type': 'City', name: 'Pingtung' },
    { '@type': 'City', name: 'Tainan' },
  ],
  availableLanguage: ['English', 'Chinese'],
  sameAs: ['https://line.me/R/ti/p/@637fbbyh'],
}

export default function EnglishLandingPage() {
  return (
    <>
      <Header />
      <main className={styles.page}>
        <div className={styles.shell}>
          <p className={styles.eyebrow}>ENGLISH BOOKING · KAOHSIUNG</p>
          <h1>Gay massage in Kaohsiung for international visitors</h1>
          <p className={styles.lead}>
            PROFOUND ROOM is an appointment-only gay spa and male massage service in Kaohsiung. We help guests connect with our partner therapists and arrange the booking, time and service location. English booking support is available through our official LINE account.
          </p>
          <div className={styles.actions}>
            <a className={styles.primaryButton} href={LINE_URL} target="_blank" rel="noreferrer">
              Contact us on LINE
            </a>
            <Link className={styles.secondaryButton} href="/">
              中文首頁
            </Link>
          </div>

          <section className={styles.section} aria-labelledby="services-title">
            <p className={styles.sectionLabel}>WHAT WE OFFER</p>
            <h2 id="services-title">Private male massage and gay spa booking in Kaohsiung</h2>
            <p>
              Guests can ask about gay massage, male massage, oil massage, deep relaxation and selected men&apos;s spa options. Therapist availability, service details and pricing vary by therapist, so please contact customer service before confirming a booking.
            </p>
            <p>
              We welcome LGBTQ+ travelers and visitors who prefer a private, respectful appointment. The service is for adults aged 18 and over.
            </p>
          </section>

          <section className={styles.section} aria-labelledby="location-title">
            <p className={styles.sectionLabel}>LOCATION AND ARRIVAL</p>
            <h2 id="location-title">How service locations are arranged</h2>
            <p>
              PROFOUND ROOM has no fixed physical storefront. In Kaohsiung, the arrangement is based on your booking request and may be an outcall visit or a nearby rented external space. The service area includes Sanmin District and the area around Kaohsiung Station, subject to availability.
            </p>
            <p>
              For Pingtung or Tainan, service is outcall only and depends on the therapist&apos;s schedule. Kaohsiung Station, Pingtung Station and Tainan Station are used as distance reference points. They are not fixed service addresses.
            </p>
          </section>

          <section className={styles.section} aria-labelledby="booking-title">
            <p className={styles.sectionLabel}>HOW TO BOOK</p>
            <h2 id="booking-title">Simple English booking process</h2>
            <ol className={styles.steps}>
              <li>Send us your preferred date, time and service area on LINE.</li>
              <li>Tell us that you need English booking support.</li>
              <li>We check therapist availability and explain the service arrangement.</li>
              <li>Visit only after customer service confirms the appointment and location.</li>
            </ol>
            <p className={styles.note}>
              Please do not visit without confirmation. The exact location is shared after the booking arrangement is confirmed.
            </p>
          </section>

          <section className={styles.faqSection} aria-labelledby="faq-title">
            <p className={styles.sectionLabel}>TRAVELER FAQ</p>
            <h2 id="faq-title">Questions from international visitors</h2>
            <div className={styles.faqList}>
              {faqItems.map((item) => (
                <details key={item.question} className={styles.faqItem}>
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </section>

          <section className={styles.finalCta} aria-label="English booking contact">
            <h2>Planning a Kaohsiung trip?</h2>
            <p>Message us before your visit so we can check the current schedule and arrangement.</p>
            <a className={styles.primaryButton} href={LINE_URL} target="_blank" rel="noreferrer">
              Start an English booking inquiry
            </a>
          </section>
        </div>
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
    </>
  )
}
