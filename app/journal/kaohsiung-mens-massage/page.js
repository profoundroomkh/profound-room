import Header from '../../../components/Header'
import JournalCTA from '../../../components/JournalCTA'

export const metadata = {
  alternates: { canonical: 'https://profoundroom.com/journal/kaohsiung-mens-massage' },
}

export default function KaohsiungMensMassage() {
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
            高雄男士按摩，
            <br />
            為什麼越來越多人需要？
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
            男士按摩與預約制放鬆空間。
            <br />
            <br />
            對不少人而言，
            那已經不只是按摩，
            而是一種讓情緒慢下來的方式。
          </p>

          <section style={{ marginBottom: '90px' }}>
            <h2
              style={{
                fontSize: '34px',
                fontWeight: '300',
                marginBottom: '26px',
              }}
            >
              放鬆，
              已經變成很重要的事情
            </h2>

            <p
              style={{
                color: 'rgba(255,255,255,0.72)',
                lineHeight: '2.2',
                fontSize: '17px',
              }}
            >
              長時間工作、
              高壓生活、
              資訊疲勞，
              讓很多人其實很難真正休息。
              <br />
              <br />
              所以現在越來越多人開始重視：
              <br />
              身體與情緒能否真正放鬆。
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
              男士按摩，
              更重視空間感與節奏
            </h2>

            <p
              style={{
                color: 'rgba(255,255,255,0.72)',
                lineHeight: '2.2',
                fontSize: '17px',
              }}
            >
              相較於快速商業化空間，
              現在很多男士 SPA
              更重視整體沉浸感。
              <br />
              <br />
              從燈光、
              音樂、
              氣味、
              空間距離，
              到放鬆節奏，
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
              預約制空間，
              讓人更容易安心
            </h2>

            <p
              style={{
                color: 'rgba(255,255,255,0.72)',
                lineHeight: '2.2',
                fontSize: '17px',
              }}
            >
              許多人會選擇預約制男士 SPA，
              是因為更在意隱私與安靜感。
              <br />
              <br />
              少了人流與等待，
              整體情緒也更容易慢下來。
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
              真正舒服的空間，
              往往很安靜
            </h2>

            <p
              style={{
                color: 'rgba(255,255,255,0.72)',
                lineHeight: '2.2',
                fontSize: '17px',
                marginBottom: '120px',
              }}
            >
              對很多人而言，
              真正的放鬆，
              並不是熱鬧或刺激。
              <br />
              <br />
              而是一個能讓自己安靜下來的地方。
            </p>
          </section>
        </div>
      </main>
    </>
  )
}
