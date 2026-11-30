import Header from '../../../components/Header'
import JournalCTA from '../../../components/JournalCTA'


export const metadata = {
  alternates: { canonical: 'https://profoundroom.com/journal/immersive-relaxation-experience' },
}

export default function ImmersiveRelaxationExperience() {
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
            沉浸式放鬆體驗，
            <br />
            到底是什麼？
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
            現在越來越多人開始重視：
            <br />
            「沉浸式放鬆」。
            <br />
            <br />
            但很多人其實不太確定，
            那到底代表什麼。
          </p>

          <section style={{ marginBottom: '90px' }}>
            <h2
              style={{
                fontSize: '34px',
                fontWeight: '300',
                marginBottom: '26px',
              }}
            >
              真正的放鬆，
              不只是按摩本身
            </h2>

            <p
              style={{
                color: 'rgba(255,255,255,0.72)',
                lineHeight: '2.2',
                fontSize: '17px',
              }}
            >
              對很多人而言，
              真正能讓情緒慢下來的，
              往往不是單純按摩。
              <br />
              <br />
              而是整個空間帶來的感受。
              <br />
              <br />
              包含燈光、
              音樂、
              香氣、
              空氣感，
              甚至是說話的節奏，
              都會影響放鬆感。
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
              沉浸感，
              來自很多細節
            </h2>

            <p
              style={{
                color: 'rgba(255,255,255,0.72)',
                lineHeight: '2.2',
                fontSize: '17px',
              }}
            >
              為什麼有些空間，
              一走進去就能讓人放鬆？
              <br />
              <br />
              因為真正舒服的空間，
              通常很重視細節。
              <br />
              <br />
              光線是否柔和、
              氣味是否舒服、
              空間是否安靜，
              都會影響整體感受。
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
              開始需要「安靜」
            </h2>

            <p
              style={{
                color: 'rgba(255,255,255,0.72)',
                lineHeight: '2.2',
                fontSize: '17px',
              }}
            >
              高壓生活、
              長時間工作、
              快節奏資訊，
              讓很多人其實很難真正休息。
              <br />
              <br />
              所以現在越來越多人開始尋找：
              <br />
              能安靜下來的空間。
              <br />
              <br />
              對部分人而言，
              那甚至比按摩本身更重要。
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
              放鬆，
              其實是一種節奏
            </h2>

            <p
              style={{
                color: 'rgba(255,255,255,0.72)',
                lineHeight: '2.2',
                fontSize: '17px',
                marginBottom: '120px',
              }}
            >
              真正好的沉浸式空間，
              不會刻意讓人興奮。
              <br />
              <br />
              而是讓情緒慢慢沉下來，
              找回舒服的節奏。
            </p>
          </section>
        </div>
      </main>
    </>
  )
}
