import Header from '../../../components/Header'
import JournalCTA from '../../../components/JournalCTA'

export const metadata = {
  alternates: { canonical: 'https://profoundroom.com/journal/why-people-need-relaxation-at-night' },
}

export default function WhyPeopleNeedRelaxationAtNight() {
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
            為什麼越晚，
            <br />
            人反而越需要放鬆？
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
            很多人真正開始感到疲憊，
            往往不是白天。
            <br />
            <br />
            而是深夜安靜下來之後。
          </p>

          <section style={{ marginBottom: '90px' }}>
            <h2
              style={{
                fontSize: '34px',
                fontWeight: '300',
                marginBottom: '26px',
              }}
            >
              白天忙碌時，
              情緒其實還撐得住
            </h2>

            <p
              style={{
                color: 'rgba(255,255,255,0.72)',
                lineHeight: '2.2',
                fontSize: '17px',
              }}
            >
              工作、
              訊息、
              人際、
              行程，
              讓很多人白天幾乎沒有停下來的時間。
              <br />
              <br />
              那時候大腦還在高速運轉，
              所以不一定會立刻感受到疲憊。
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
              真正安靜下來後，
              才開始感覺累
            </h2>

            <p
              style={{
                color: 'rgba(255,255,255,0.72)',
                lineHeight: '2.2',
                fontSize: '17px',
              }}
            >
              很多人在回家、
              洗完澡、
              關掉工作訊息後，
              才突然感覺：
              <br />
              「今天真的好累。」
              <br />
              <br />
              那其實是情緒開始慢慢鬆下來的時候。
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
              越來越多人，
              開始需要深夜放鬆空間
            </h2>

            <p
              style={{
                color: 'rgba(255,255,255,0.72)',
                lineHeight: '2.2',
                fontSize: '17px',
              }}
            >
              現在很多人選擇深夜按摩、
              男士 SPA、
              預約制放鬆空間，
              其實不只是因為身體疲勞。
              <br />
              <br />
              更多時候，
              是想找一個能暫時安靜下來的地方。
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
              人只是需要喘口氣
            </h2>

            <p
              style={{
                color: 'rgba(255,255,255,0.72)',
                lineHeight: '2.2',
                fontSize: '17px',
                marginBottom: '120px',
              }}
            >
              真正的放鬆，
              不一定是逃離什麼。
              <br />
              <br />
              有時候，
              只是需要一段能安靜休息的時間。
            </p>
          </section>
        </div>
      </main>
    </>
  )
}
