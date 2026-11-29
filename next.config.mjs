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
    ]
  },
}

export default nextConfig
