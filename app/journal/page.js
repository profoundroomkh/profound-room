import Header from '../../components/Header'
import JournalCTA from '../../components/JournalCTA'
export const metadata = {
  alternates: { canonical: 'https://profoundroom.com/journal' },
}

export default function JournalPage() {
  const posts = [
    {
      title:
        '屏東市直男按摩怎麼找？外出到府預約指南',

      description:
        '深寓無固定實體店面，屏東市區僅提供外出到府服務，並整理師傅班表與 LINE 預約流程。',

      link:
        '/journal/pingtung-straight-massage',
    },

    {
      title:
        '台南市區按摩怎麼預約？外出到府服務說明',

      description:
        'Odin 可於台南市區及高雄預約；台南僅提供外出到府，整理服務範圍、到府距離與 LINE 預約確認方式。',

      link:
        '/journal/tainan-city-massage',
    },

    {
      title:
        '高雄直男按摩是什麼？服務對象、方案與預約方式一次看',

      description:
        '想了解高雄直男按摩、直男同志按摩與直男師傅方案？本文整理服務特色、價格方向、師傅班表與預約流程。',

      link:
        '/journal/kaohsiung-straight-massage',
    },

    {
      title:
        '高雄直男按摩價格怎麼算？90 分鐘與 120 分鐘方案整理',

      description:
        '整理高雄直男按摩價格、90 分鐘與 120 分鐘直男師傅專屬方案、服務內容與預約方式。',

      link:
        '/journal/kaohsiung-straight-massage-price',
    },

    {
      title:
        '第一次直男按摩怎麼預約？時段與注意事項',

      description:
        '第一次預約直男按摩或直男同志按摩不用緊張，本文整理師傅選擇、班表確認與 LINE 預約流程。',

      link:
        '/journal/first-straight-massage-booking',
    },

    {
  title:
    '高雄同志按摩推薦怎麼選？5個初次體驗前必看的重點',

  description:
    '第一次尋找高雄同志按摩服務時，如何挑選適合自己的放鬆空間？本文整理五個實用重點，幫助你找到更適合自己的體驗。',

  link:
    '/journal/how-to-choose-gay-massage-kaohsiung',
},

{
  title:
    '高雄男按摩推薦｜第一次預約前常見問題整理',

  description:
    '首次預約男按摩服務前，常見疑問一次整理，幫助你更安心安排自己的放鬆時光。',

  link:
    '/journal/kaohsiung-male-massage-guide',
},

{
  title:
    '為什麼越來越多人選擇預約制 Gay SPA？',

  description:
    '預約制 Gay SPA 近年受到許多人喜愛，本文分享其受歡迎的原因與特色。',

  link:
    '/journal/why-private-gay-spa-is-popular',
},

{
  title:
    '精油舒壓真的能放鬆嗎？從身體與心理角度解析',

  description:
    '透過精油與按摩手法的搭配，如何幫助身體放鬆與舒緩壓力？一起深入了解。',

  link:
    '/journal/benefits-of-oil-massage',
},

{
  title:
    '深夜按摩適合哪些人？下班後的放鬆選擇',

  description:
    '晚下班、生活步調繁忙的人，為什麼越來越傾向選擇深夜按摩作為放鬆方式？',

  link:
    '/journal/night-massage-benefits',
},

{
  title:
    '高雄同志按摩與一般按摩有什麼不同？',

  description:
    '同志按摩與一般按摩有什麼差異？從空間氛圍、服務方式與體驗角度進行說明。',

  link:
    '/journal/gay-massage-vs-normal-massage',
},
    {
      title:
        '第一次體驗 Gay SPA 前，可以先知道的事',

      description:
        '第一次接觸男士 SPA 與 Gay SPA 時，許多人會感到緊張與陌生。這篇文章整理了第一次預約前，可以先了解的幾件事。',

      link:
        '/journal/first-gay-spa-experience',
    },

    {
      title:
        '高雄深夜放鬆空間與一般按摩有什麼不同？',

      description:
        '比起傳統按摩，深夜男士放鬆空間更重視氛圍、情緒與安靜感。',

      link:
        '/journal/kaohsiung-private-spa',
    },

    {
      title:
        '為什麼越來越多人選擇預約制男士 SPA？',

      description:
        '預約制空間能提供更好的隱私、安靜感與完整沉浸體驗。',

      link:
        '/journal/private-spa-for-men',
    },
    {
  title:
    '男士 SPA 與一般按摩最大的差別是什麼？',

  description:
    '從空間氛圍、預約制、沉浸感到情緒放鬆，男士 SPA 與一般按摩其實有很大的不同。',

  link:
    '/journal/mens-spa-vs-normal-massage',
},
    {
  title:
    '第一次男士 SPA，會很尷尬嗎？',

  description:
    '第一次接觸男士 SPA 時，多數人其實都會緊張。真正重要的，往往不是按摩本身，而是空間是否讓人安心。',

  link:
    '/journal/first-men-spa-experience',
},
    {
  title:
    '高雄有哪些適合放鬆的深夜空間？',

  description:
    '在高雄，越來越多人開始尋找能真正慢下來的深夜放鬆空間。從氛圍、安靜感到預約制體驗，都成為新的放鬆方式。',

  link:
    '/journal/kaohsiung-night-relax-space',
},
    {
  title:
    '高雄男士 SPA 推薦前，你該注意什麼？',

  description:
    '第一次尋找男士 SPA 時，真正重要的往往不只是價格，而是空間氛圍、隱私感與整體放鬆節奏。',

  link:
    '/journal/mens-spa-guide-kaohsiung',
},
    {
  title:
    '預約制男士 SPA，真的比較安全嗎？',

  description:
    '比起大量來客的商業空間，越來越多人開始重視安靜感、隱私與舒適節奏。',

  link:
    '/journal/private-spa-safety',
},
    {
  title:
    '沉浸式放鬆體驗，到底是什麼？',

  description:
    '真正的沉浸式放鬆，往往不只是按摩本身，而是整體空間、燈光、氣味與安靜感共同形成的體驗。',

  link:
    '/journal/immersive-relaxation-experience',
},
    {
  title:
    '為什麼越晚，人反而越需要放鬆？',

  description:
    '很多人真正感到疲憊的時候，其實是在深夜安靜下來之後。',

  link:
    '/journal/why-people-need-relaxation-at-night',
},
    {
  title:
    '高雄男士按摩，為什麼越來越多人需要？',

  description:
    '現在越來越多人開始重視身體與情緒放鬆。男士按摩與預約制空間，也逐漸成為新的深夜放鬆方式。',

  link:
    '/journal/kaohsiung-mens-massage',
},
  ]

  return (
    <>
      <Header />

      <main
        style={{
          background: '#050505',
          color: '#f2e1d0',
          minHeight: '100vh',
          padding: '140px 24px',
        }}
      >
        <div
          style={{
            maxWidth: '1100px',
            margin: '0 auto',
          }}
        >
          <p
            style={{
              color: '#cbb79d',
              letterSpacing: '4px',
              fontSize: '13px',
              marginBottom: '20px',
            }}
          >
            JOURNAL
          </p>

          <h1
            style={{
              fontSize: '72px',
              fontWeight: '300',
              lineHeight: '1.2',
              marginBottom: '40px',
            }}
          >
            Deep Night
            <br />
            Journal
          </h1>
  
          <p
            style={{
              color: 'rgba(255,255,255,0.65)',
              lineHeight: '2',
              maxWidth: '700px',
              marginBottom: '100px',
              fontSize: '18px',
            }}
          >
            關於男士放鬆空間、深夜情緒、
            預約制 Gay SPA 與沉浸式療癒體驗。
          </p>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '32px',
            }}
          >
            {posts.map((post, index) => (
              <a
                key={index}
                href={post.link}
                style={{
                  background: '#111',
                  borderRadius: '32px',
                  padding: '50px 40px',
                  border:
                    '1px solid rgba(255,255,255,0.06)',
                  textDecoration: 'none',
                }}
              >
                <h2
                  style={{
                    color: '#f2e1d0',
                    fontSize: '34px',
                    fontWeight: '300',
                    marginBottom: '18px',
                    lineHeight: '1.5',
                  }}
                >
                  {post.title}
                </h2>

                <p
                  style={{
                    color: 'rgba(255,255,255,0.65)',
                    lineHeight: '2',
                    fontSize: '16px',
                  }}
                >
                  {post.description}
                </p>
              </a>
            ))}
          </div>
        </div>
      </main>
    </>
  )
}
