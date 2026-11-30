import Header from '../../../components/Header'
import JournalCTA from '../../../components/JournalCTA'

export const metadata = {
  alternates: { canonical: 'https://profoundroom.com/journal/mens-spa-vs-normal-massage' },
}

export default function MensSpaVsMassagePage() {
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
            男士 SPA 與一般按摩，
            <br />
            最大的差別是什麼？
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
            很多人第一次接觸男士 SPA 時，
            其實都會有一個疑問：
            <br />
            「它和一般按摩到底差在哪？」
            <br />
            <br />
            表面上看起來，
            都是按摩與放鬆，
            但實際體驗後，
            多數人會發現兩者的節奏、
            氛圍與感受其實非常不同。
          </p>

          <section style={{ marginBottom: '90px' }}>
            <h2
              style={{
                fontSize: '34px',
                fontWeight: '300',
                marginBottom: '26px',
              }}
            >
              不只是按摩，
              而是整體空間感受
            </h2>

            <p
              style={{
                color: 'rgba(255,255,255,0.72)',
                lineHeight: '2.2',
                fontSize: '17px',
              }}
            >
              一般按摩店，
              大多更偏向快速放鬆、
              身體痠痛處理與短時間恢復。
              <br />
              <br />
              而預約制男士 SPA，
              更重視整體沉浸感。
              <br />
              從燈光、氣味、音樂、
              空間距離感到節奏安排，
              都會影響整體體驗。
              <br />
              <br />
              很多人真正需要的，
              不只是身體放鬆，
              而是一段能暫時離開日常壓力的時間。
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
              預約制空間，
              能保有更完整的安靜感
            </h2>

            <p
              style={{
                color: 'rgba(255,255,255,0.72)',
                lineHeight: '2.2',
                fontSize: '17px',
              }}
            >
              許多人會選擇預約制男士 SPA，
              是因為更在意隱私感與舒適節奏。
              <br />
              <br />
              相較於傳統開放式按摩空間，
              預約制能減少等待、
              人流與干擾感，
              讓整體情緒更容易沉下來。
              <br />
              <br />
              對不少長時間工作、
              情緒壓力較高的人來說，
              這種安靜感其實非常重要。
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
              男士放鬆空間，
              越來越重視情緒體驗
            </h2>

            <p
              style={{
                color: 'rgba(255,255,255,0.72)',
                lineHeight: '2.2',
                fontSize: '17px',
              }}
            >
              現在越來越多男士 SPA，
              開始強調空間氛圍、
              情緒放鬆與沉浸式體驗。
              <br />
              <br />
              比起單純按摩，
              更多人其實在尋找：
              <br />
              一個能真正慢下來、
              安靜休息的地方。
              <br />
              <br />
              對部分客人而言，
              那更像是一種深夜裡的短暫抽離感。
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
              找到適合自己的放鬆方式，
              比什麼都重要
            </h2>

            <p
              style={{
                color: 'rgba(255,255,255,0.72)',
                lineHeight: '2.2',
                fontSize: '17px',
                marginBottom: '120px',
              }}
            >
              無論是一般按摩、
              油壓、指壓，
              或預約制男士 SPA，
              每個人適合的放鬆方式都不同。
              <br />
              <br />
              真正重要的，
              是能否在那段時間裡，
              讓自己慢下來，
              短暫離開日常壓力與疲憊感。
            </p>
          </section>
        </div>
      </main>
    </>
  )
}
