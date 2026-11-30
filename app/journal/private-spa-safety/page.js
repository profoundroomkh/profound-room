import Header from '../../../components/Header'
import JournalCTA from '../../../components/JournalCTA'

export const metadata = {
  alternates: { canonical: 'https://profoundroom.com/journal/private-spa-safety' },
}

export default function PrivateSpaSafety() {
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
            預約制男士 SPA，
            <br />
            真的比較安全嗎？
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
            其實最在意的，
            往往不是按摩內容，
            而是空間是否讓人安心。
          </p>

          <section style={{ marginBottom: '90px' }}>
            <h2
              style={{
                fontSize: '34px',
                fontWeight: '300',
                marginBottom: '26px',
              }}
            >
              預約制空間，
              能降低干擾感
            </h2>

            <p
              style={{
                color: 'rgba(255,255,255,0.72)',
                lineHeight: '2.2',
                fontSize: '17px',
              }}
            >
              相較於大量來客的商業空間，
              預約制男士 SPA
              通常更能保有安靜感與隱私。
              <br />
              <br />
              少了等待、
              人流與陌生干擾，
              情緒也更容易放鬆下來。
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
              真正舒服的空間，
              不會讓人有壓力
            </h2>

            <p
              style={{
                color: 'rgba(255,255,255,0.72)',
                lineHeight: '2.2',
                fontSize: '17px',
              }}
            >
              很多人第一次預約前，
              都會擔心自己會不會不自在。
              <br />
              <br />
              但真正重視氛圍與界線感的空間，
              通常更在意舒適節奏與尊重感。
              <br />
              <br />
              對許多人而言，
              安心感其實比按摩本身更重要。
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
              放鬆，
              應該是一件自然的事
            </h2>

            <p
              style={{
                color: 'rgba(255,255,255,0.72)',
                lineHeight: '2.2',
                fontSize: '17px',
              }}
            >
              現在越來越多人選擇
              預約制男士 SPA，
              其實是因為更需要一個
              能真正慢下來的地方。
              <br />
              <br />
              安靜、
              放鬆、
              有界線感，
              才是越來越多人重視的事情。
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
              找到適合自己的空間，
              才是最重要的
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
              深夜放鬆空間，
              或預約制男士 SPA，
              每個人適合的節奏都不同。
              <br />
              <br />
              真正重要的，
              是那個空間能否讓自己安心。
            </p>
          </section>
        </div>
      </main>
    </>
  )
}
