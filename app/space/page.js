import Image from 'next/image'
import Link from 'next/link'
import Header from '../../components/Header'
import styles from './page.module.css'

export const metadata = {
  title: '空間介紹｜深寓 PROFOUND ROOM',
  description: '無固定實體店面，深寓網站環境照僅供參考。實際服務地點依客人需求安排到府或臨時外部場地。',
  alternates: {
    canonical: 'https://profoundroom.com/space',
  },
}

const environmentPhotos = [
  { src: '/images/gallery-1.jpg', alt: '暖色燈光與按摩床的空間環境參考照' },
  { src: '/images/gallery-2.jpg', alt: '按摩療程空間氛圍參考照' },
  { src: '/images/gallery-3.jpg', alt: '室內植栽與柔和燈光的環境參考照' },
  { src: '/images/gallery-4.jpg', alt: '療程空間與用品細節參考照' },
]

export default function SpacePage() {
  return (
    <>
      <Header />
      <main className={styles.main}>
        <div className={styles.container}>
          <header className={styles.heading}>
            <p className={styles.eyebrow}>SPACE & ENVIRONMENT</p>
            <h1>空間介紹</h1>
            <p className={styles.notice}>無固定實體店面，環境照僅供參考。</p>
            <p className={styles.description}>
              照片呈現過往療程環境與空間氛圍，並非目前固定營業地址或指定服務場地。服務範圍以高雄市三民區及高雄車站步行約 3 分鐘可達的周邊為主；高雄地區依預約需求安排到府或協調租借附近外部場地，非高雄區僅提供外出到府服務。到府距離起算點依服務地區，以高雄車站、屏東車站或台南車站為準；實際安排請先透過客服確認。
            </p>
          </header>

          <div className={styles.gallery} aria-label="深寓環境參考照片">
            {environmentPhotos.map((photo, index) => (
              <figure className={styles.photoCard} key={photo.src}>
                <div className={styles.photoFrame}>
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    priority={index === 0}
                    sizes="(max-width: 640px) 50vw, (max-width: 960px) 33vw, 25vw"
                  />
                </div>
                <figcaption className={styles.caption}>{photo.alt}</figcaption>
              </figure>
            ))}
          </div>

          <p className={styles.finalNote}>
            每次預約的服務地點將依需求另行確認，請勿依照片推定固定店址。
          </p>
          <Link className={styles.reservationLink} href="/reservation">
            查看預約方式 <span aria-hidden="true">→</span>
          </Link>
        </div>
      </main>
    </>
  )
}
