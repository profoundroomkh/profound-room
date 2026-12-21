/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: '/space/atmosphere',
        destination: '/space',
        permanent: true,
      },
      {
        source: '/space/bath',
        destination: '/space',
        permanent: true,
      },
      {
        source: '/space/bath/private-room',
        destination: '/space',
        permanent: true,
      },
      {
        source: '/space/bath/private-room/detail',
        destination: '/space',
        permanent: true,
      },
      {
        source: '/space/detail',
        destination: '/space',
        permanent: true,
      },
      {
        source: '/space/private-room',
        destination: '/space',
        permanent: true,
      },
      {
        source: '/space/second-studio',
        destination: '/space',
        permanent: true,
      },
      {
        source: '/space/space/atmosphere',
        destination: '/space',
        permanent: true,
      },
      // Journal 文章舊根目錄網址 → /journal/ 新網址（2026-12-21 新增，修復 Google 索引舊 404 網址）
      { source: '/kaohsiung-private-spa', destination: '/journal/kaohsiung-private-spa', permanent: true },
      { source: '/kaohsiung-gay-spa', destination: '/journal/kaohsiung-gay-spa', permanent: true },
      { source: '/kaohsiung-mens-massage', destination: '/journal/kaohsiung-mens-massage', permanent: true },
      { source: '/pingtung-straight-massage', destination: '/journal/pingtung-straight-massage', permanent: true },
      { source: '/tainan-city-massage', destination: '/journal/tainan-city-massage', permanent: true },
      { source: '/kaohsiung-straight-massage', destination: '/journal/kaohsiung-straight-massage', permanent: true },
      { source: '/kaohsiung-straight-massage-price', destination: '/journal/kaohsiung-straight-massage-price', permanent: true },
      { source: '/first-straight-massage-booking', destination: '/journal/first-straight-massage-booking', permanent: true },
      { source: '/how-to-choose-gay-massage-kaohsiung', destination: '/journal/how-to-choose-gay-massage-kaohsiung', permanent: true },
      { source: '/kaohsiung-male-massage-guide', destination: '/journal/kaohsiung-male-massage-guide', permanent: true },
      { source: '/why-private-gay-spa-is-popular', destination: '/journal/why-private-gay-spa-is-popular', permanent: true },
      { source: '/benefits-of-oil-massage', destination: '/journal/benefits-of-oil-massage', permanent: true },
      { source: '/night-massage-benefits', destination: '/journal/night-massage-benefits', permanent: true },
      { source: '/gay-massage-vs-normal-massage', destination: '/journal/gay-massage-vs-normal-massage', permanent: true },
      { source: '/first-men-spa-experience', destination: '/journal/first-men-spa-experience', permanent: true },
      { source: '/first-gay-spa-experience', destination: '/journal/first-gay-spa-experience', permanent: true },
      { source: '/immersive-relaxation-experience', destination: '/journal/immersive-relaxation-experience', permanent: true },
      { source: '/kaohsiung-night-relax-space', destination: '/journal/kaohsiung-night-relax-space', permanent: true },
      { source: '/mens-spa-guide-kaohsiung', destination: '/journal/mens-spa-guide-kaohsiung', permanent: true },
      { source: '/mens-spa-vs-normal-massage', destination: '/journal/mens-spa-vs-normal-massage', permanent: true },
      { source: '/private-spa-for-men', destination: '/journal/private-spa-for-men', permanent: true },
      { source: '/private-spa-safety', destination: '/journal/private-spa-safety', permanent: true },
      { source: '/why-people-need-relaxation-at-night', destination: '/journal/why-people-need-relaxation-at-night', permanent: true },
    ]
  },
}

export default nextConfig
