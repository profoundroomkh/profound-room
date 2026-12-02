import Header from '../../../components/Header'
import JournalCTA from '../../../components/JournalCTA'
import JournalArticleSchema from '../../../components/JournalArticleSchema'

export const metadata = {
  title: '台南市區按摩怎麼預約？外出到府服務說明｜深寓 PROFOUND ROOM',
  description:
    '尋找台南市區男士按摩或同志按摩？深寓無固定實體店面，Odin 可於台南市區及高雄預約；台南僅提供外出到府，請先以 LINE 確認。',
  keywords: [
    '台南市區按摩',
    '台南市區男士按摩',
    '台南市區同志按摩',
    '台南市區直男按摩',
    '台南市區外出到府',
  ],
  alternates: {
    canonical: 'https://profoundroom.com/journal/tainan-city-massage',
  },
  openGraph: {
    title: '台南市區按摩怎麼預約？外出到府服務說明',
    description:
      'Odin 可於台南市區及高雄預約；台南僅提供外出到府服務，無固定實體店面，日期、時段與地點請先透過官方 LINE 確認。',
    url: 'https://profoundroom.com/journal/tainan-city-massage',
    siteName: 'PROFOUND ROOM 深寓',
    locale: 'zh_TW',
    type: 'article',
  },
}

const linkStyle = {
  color: '#d7b79e',
  textDecoration: 'underline',
  textUnderlineOffset: '4px',
}

export default function TainanCityMassagePage() {
  return (
    <>
      <Header />
      <JournalArticleSchema
        headline="台南市區按摩怎麼預約？外出到府服務說明"
        description="Odin 可於台南市區及高雄預約；台南僅提供外出到府服務。本文整理服務範圍、到府距離與預約確認方式。"
        url="https://profoundroom.com/journal/tainan-city-massage"
        keywords={['台南市區按摩', '台南市區男士按摩', '台南市區外出到府']}
        datePublished="2026-12-02"
      />
      <main
        style={{
          maxWidth: '900px',
          margin: '0 auto',
          padding: '140px 24px',
          color: '#f2e1d0',
          background: '#050505',
          lineHeight: '2',
        }}
      >
        <p style={{ color: '#b9977d', letterSpacing: '4px', fontSize: '13px' }}>
          DEEP NIGHT JOURNAL
        </p>
        <h1
          style={{
            fontSize: '48px',
            fontWeight: 300,
            lineHeight: 1.35,
            margin: '18px 0 32px',
          }}
        >
          台南市區按摩怎麼預約？
          <br />
          外出到府服務說明
        </h1>
        <JournalCTA />

        <p>
          如果你正在尋找台南市區男士按摩或同志按摩服務，可以先查看師傅班表，再透過官方 LINE 詢問日期與安排。
          深寓無固定實體店面；Odin 可依班表於台南市區與高雄預約，服務是否可安排仍以客服確認為準。
        </p>

        <h2>台南市區的服務方式</h2>
        <p>
          台南屬非高雄服務區，僅提供外出到府服務（飯店／旅館／客住處），不提供臨時外部場地租借。
          請先提供希望的日期、時段與服務地點，由客服確認 Odin 是否能接單及實際安排；收到確認前請勿自行前往任何場地。
        </p>

        <h2>台南車站是距離起算點，不是服務地址</h2>
        <p>
          台南市區到府距離以台南車站為起點計算。車站僅作為距離計算基準，並非深寓的固定店址、集合地點或指定服務場地。
          官網目前到府 0–1 公里內免加收；其他距離與可安排範圍，請依實際服務地址向官方 LINE 客服確認。
        </p>

        <h2>預約前先確認師傅、價格與時段</h2>
        <p>
          Odin 的可預約時段會依班表更新。你可以先到
          {' '}
          <a href="/#therapists" style={linkStyle}>
            官網師傅列表與班表
          </a>
          {' '}
          確認目前資訊，再查看
          {' '}
          <a href="/#pricing" style={linkStyle}>
            課程與到府說明
          </a>
          ，並透過官方 LINE 提供日期、時段與大致服務區域。實際方案、費用與地點須由客服逐項確認。
        </p>

        <h2>台南市區按摩預約流程</h2>
        <p>
          建議先準備希望的日期與時段，並說明服務地址屬於台南市區。客服確認師傅班表、到府可行性與相關費用後，
          才算完成安排。詳細規則也可先看
          {' '}
          <a href="/reservation" style={linkStyle}>
            預約說明
          </a>
          。
        </p>

        <h2>常見問題</h2>
        <p>
          <strong>深寓在台南有固定店面嗎？</strong>
          <br />
          沒有。深寓無固定實體店面，台南市區只安排外出到府；台南車站只是到府距離的計算起點。
        </p>
        <p>
          <strong>Odin 只在台南服務嗎？</strong>
          <br />
          不是。Odin 也可在高雄預約；台南市區是額外支援區域，實際可約日期與時段請以班表及客服確認。
        </p>

        <p>
          想安排台南市區男士按摩，請先透過官方 LINE 確認服務時段與地址是否可行；完成確認後再依客服提供的資訊安排。
          如同時比較其他支援地區，也可參考
          {' '}
          <a href="/journal/pingtung-straight-massage" style={linkStyle}>
            屏東市區外出到府服務說明
          </a>
          。
        </p>

        <JournalCTA />
      </main>
    </>
  )
}
