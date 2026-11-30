import Header from '../../../components/Header'
import JournalCTA from '../../../components/JournalCTA'

export const metadata = {
  alternates: { canonical: 'https://profoundroom.com/journal/kaohsiung-night-relax-space' },
}

export default function KaohsiungNightRelaxPage() {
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
            maxWidth: '860px',
            margin: '0 auto',
          }}
        >
          <p
            style={{
              color: '#cbb79d',
              letterSpacing: '4px',
              fontSize: '12px',
              marginBottom: '20px',
            }}
          >
            JOURNAL
          </p>

          <h1
            style={{
              fontSize: '64px',
              fontWeight: '300',
              lineHeight: '1.25',
              marginBottom: '40px',
            }}
          >
            高雄有哪些適合放鬆的
            <br />
            深夜空間？
          </h1>
  <JournalCTA />
          <p
            style={{
              color: 'rgba(255,255,255,0.68)',
              lineHeight: '2.1',
              fontSize: '18px',
              marginBottom: '100px',
            }}
          >
            對許多人來說，
            真正需要放鬆的時間，
            往往是在深夜。
            <br />
            <br />
            結束工作、
            下班回家後，
            才終於有時間讓情緒慢下來。
          </p>

          <section style={{ marginBottom: '90px' }}>
            <h2
              style={{
                fontSize: '34px',
                fontWeight: '300',
                marginBottom: '26px',
              }}
            >
              深夜的安靜感，
              和白天完全不同
            </h2>

            <p
              style={{
                color: 'rgba(255,255,255,0.72)',
                lineHeight: '2.2',
                fontSize: '17px',
              }}
            >
              很多人會選擇深夜放鬆，
              其實是因為那個時間的節奏比較慢。
              <br />
              <br />
              少了白天的人流與壓力，
              空間也更容易讓人安靜下來。
              <br />
              <br />
              對長時間工作、
              高壓生活的人而言，
              那種短暫抽離感其實非常重要。
            </p>
          </section>

          <section style={{ marginBottom: '90px' }}>
            <h2
              style={{
                fontSize: '34px',
                fontWeight: '300',
                marginBottom: '26px',
              }}
            >
              越來越多人開始重視
              空間氛圍
            </h2>

            <p
              style={{
                color: 'rgba(255,255,255,0.72)',
                lineHeight: '2.2',
                fontSize: '17px',
              }}
            >
              現在不少人尋找的，
              已經不只是按摩本身。
              <br />
              <br />
              比起快速商業化的空間，
              更多人開始在意：
              <br />
              燈光、
              音樂、
              隱私感、
              空氣感與整體情緒。
              <br />
              <br />
              那些細節，
              都會影響真正的放鬆感。
            </p>
          </section>

          <section style={{ marginBottom: '90px' }}>
            <h2
              style={{
                fontSize: '34px',
                fontWeight: '300',
                marginBottom: '26px',
              }}
            >
              預約制男士空間，
              成為另一種選擇
            </h2>

            <p
              style={{
                color: 'rgba(255,255,255,0.72)',
                lineHeight: '2.2',
                fontSize: '17px',
              }}
            >
              在高雄，
              也越來越多人開始接觸
              預約制男士 SPA 與深夜放鬆空間。
              <br />
              <br />
              相較於大量來客的商業空間，
              預約制更容易保有安靜感與隱私。
              <br />
              <br />
              對部分客人而言，
              那更像是一段讓情緒慢下來的時間。
            </p>
          </section>

          <section>
            <h2
              style={{
                fontSize: '34px',
                fontWeight: '300',
                marginBottom: '26px',
              }}
            >
              有時候，
              真正需要的只是安靜一下
            </h2>

            <p
              style={{
                color: 'rgba(255,255,255,0.72)',
                lineHeight: '2.2',
                fontSize: '17px',
                marginBottom: '120px',
              }}
            >
              對許多人而言，
              放鬆並不一定是熱鬧或娛樂。
              <br />
              <br />
              有時候，
              只是想在深夜裡，
              找到一個能安靜休息的地方。
            </p>
          </section>
        </div>
      </main>
    </>
  )
}
