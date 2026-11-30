import Header from '../../../components/Header'
import JournalCTA from '../../../components/JournalCTA'

export const metadata = {
  alternates: { canonical: 'https://profoundroom.com/journal/mens-spa-guide-kaohsiung' },
}

export default function MensSpaGuideKaohsiung() {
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
            高雄男士 SPA 推薦前，
            <br />
            你該注意什麼？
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
            現在越來越多人開始接觸
            男士 SPA 與預約制放鬆空間。
            <br />
            <br />
            但第一次尋找適合自己的空間時，
            很多人其實不知道該從哪裡開始。
          </p>

          <section style={{ marginBottom: '90px' }}>
            <h2
              style={{
                fontSize: '34px',
                fontWeight: '300',
                marginBottom: '26px',
              }}
            >
              比起價格，
              更重要的是空間感
            </h2>

            <p
              style={{
                color: 'rgba(255,255,255,0.72)',
                lineHeight: '2.2',
                fontSize: '17px',
              }}
            >
              很多人第一次找男士 SPA 時，
              會先看價格。
              <br />
              <br />
              但真正影響體驗的，
              通常是空間氛圍、
              隱私感與整體節奏。
              <br />
              <br />
              一個舒服的空間，
              往往會讓人真正放鬆下來。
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
              更容易保有安靜感
            </h2>

            <p
              style={{
                color: 'rgba(255,255,255,0.72)',
                lineHeight: '2.2',
                fontSize: '17px',
              }}
            >
              相較於大量人流的商業空間，
              預約制男士 SPA
              通常更重視隱私與舒適節奏。
              <br />
              <br />
              對不少人而言，
              那種安靜感，
              才是真正能放鬆的原因。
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
              放鬆感，
              其實來自很多細節
            </h2>

            <p
              style={{
                color: 'rgba(255,255,255,0.72)',
                lineHeight: '2.2',
                fontSize: '17px',
              }}
            >
              燈光、
              香氣、
              音樂、
              空氣感、
              空間距離，
              都會影響整體體驗。
              <br />
              <br />
              越來越多人開始重視的，
              已經不只是按摩本身，
              而是整個情緒能否慢下來。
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
              找到適合自己的節奏，
              才是最重要的事情
            </h2>

            <p
              style={{
                color: 'rgba(255,255,255,0.72)',
                lineHeight: '2.2',
                fontSize: '17px',
                marginBottom: '120px',
              }}
            >
              每個人需要的放鬆方式都不同。
              <br />
              <br />
              有些人喜歡熱鬧，
              有些人則更需要安靜。
              <br />
              <br />
              真正重要的，
              是能否在那段時間裡，
              讓自己短暫離開日常壓力。
            </p>
          </section>
        </div>
      </main>
    </>
  )
}
