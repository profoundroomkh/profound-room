import BackgroundMusic from '../components/BackgroundMusic'
import AgeGate from '../components/AgeGate'
import './globals.css'
import Script from 'next/script'

export const metadata = {
  verification: {
    google:
      'lLXC421Mze9xeGmQsBV33sdP3ipp6apLvDdqnB7rwFU',
  },

  metadataBase: new URL('https://profoundroom.com'),

  icons: {
    icon: '/favicon.png',
    shortcut: '/favicon.ico',
    apple: '/favicon.png',
  },
  

  title:
    '深寓 PROFOUND ROOM｜高雄同志按摩 Gay SPA｜直男按摩與男士放鬆空間',

  description:
    'PROFOUND ROOM 深寓提供高雄預約制同志按摩 Gay SPA、男士按摩、直男按摩與直男同志按摩專屬方案，也服務屏東市來客；無固定實體店面，依需求安排到府或臨時外部場地。ALPHA 可預約屏東市區及高雄，Odin 可預約台南市區及高雄；非高雄區僅提供外出到府服務。',

  keywords: [
    '高雄 Gay SPA',
    '高雄男士SPA',
    'Kaohsiung Gay Spa',
    '高雄同志SPA',
    '高雄按摩',
    '高雄放鬆空間',
    '男士按摩',
    '高雄男按摩',
    '直男同志按摩',
    '直男按摩',
    '高雄直男同志按摩',
    '高雄直男按摩',
    '高雄舒壓',
    '高雄深夜按摩',
    '高雄同志按摩',
    'Gay Massage Kaohsiung',
    'Kaohsiung Gay Massage',
    '高雄男士按摩推薦',
    '高雄同志SPA推薦',
    '高雄預約制按摩',
    '高雄私人按摩',
    '高雄舒壓按摩',
    '屏東市按摩',
    '屏東市男士按摩',
    '屏東市直男按摩',
    '屏東市直男同志按摩',
    '屏東市同志按摩',
    '屏東到高雄按摩',
    '屏東男士按摩推薦',
    '屏東市區按摩',
    '屏東市區男士按摩',
    '屏東市區直男按摩',
    '屏東市區同志按摩',
    '台南市區按摩',
    '台南市區男士按摩',
    '台南市區直男按摩',
    '台南市區同志按摩',
  ],
robots: {
  index: true,
  follow: true,
  googleBot: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
    'max-video-preview': -1,
  },
},
  openGraph: {
    title: '高雄同志按摩 Gay SPA｜高雄直男按摩與男士按摩｜深寓 PROFOUND ROOM',
    description: '高雄預約制同志按摩 Gay SPA、男士按摩與直男同志按摩服務。ALPHA 可在屏東市區與高雄預約，Odin 可在台南市區與高雄預約；非高雄區僅提供外出到府，深寓無固定實體店面。',
    url: 'https://profoundroom.com',
    siteName: 'PROFOUND ROOM 深寓',
    images: [
      {
        url: '/images/profound-logo-mark.png',
        width: 720,
        height: 911,
      },
    ],
    locale: 'zh_TW',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
 return (
  <html lang="zh-Hant">
        <body>
      <BackgroundMusic />
      <AgeGate />
      <div id="google_translate_element" className="googleTranslateElement" aria-hidden="true" />
      {children}
      <footer
        style={{
          padding: '18px 16px 28px',
          textAlign: 'center',
          fontSize: '11px',
          letterSpacing: '0.04em',
          color: 'rgba(213, 185, 148, 0.55)',
        }}
      >
        營業人：高雄市程境工作室｜統一編號：61206681｜本店免用統一發票
      </footer>
      <Script id="google-translate-init" strategy="afterInteractive">
        {`
          window.googleTranslateElementInit = function () {
            if (window.google && window.google.translate) {
              new window.google.translate.TranslateElement(
                {
                  pageLanguage: 'zh-TW',
                  includedLanguages: 'en',
                  autoDisplay: false,
                },
                'google_translate_element'
              );
            }
          };
        `}
      </Script>
      <Script
        src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
        strategy="afterInteractive"
      />
      <Script
        src="https://www.googletagmanager.com/gtag/js?id=G-4E0CTT77GH"
        strategy="afterInteractive"
      />

      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];

          function gtag() {
            dataLayer.push(arguments);
          }

          window.gtag = gtag;

          gtag('js', new Date());

          gtag('config', 'G-4E0CTT77GH', {
            anonymize_ip: true,
            allow_google_signals: false,
            allow_ad_personalization_signals: false,
          });
        `}
      </Script>
    </body>
  </html>
)
}
