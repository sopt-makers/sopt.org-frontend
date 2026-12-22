// Cloudflare Pages 빌드 환경에서는 CF_PAGES=1이 자동으로 주입됩니다.
const isCloudflarePages = process.env.CF_PAGES === '1';

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    scrollRestoration: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    domains: [
      'sopt-makers.s3.ap-northeast-2.amazonaws.com',
      's3.ap-northeast-2.amazonaws.com',
      'makers-web-img.s3.ap-northeast-2.amazonaws.com',
      'user-images.githubusercontent.com',
      'avatars.githubusercontent.com',
      'i.ibb.co',
      'velog.velcdn.com',
      'leadership.ng',
      'github.githubassets.com',
      'img1.daumcdn.net',
      'blogfiles.pstatic.net',
      'images.velog.io',
      'media.disquiet.io',
      'blogfiles.pstatic.net',
      'dthumb-phinf.pstatic.net',
      'postfiles.pstatic.net',
      'images.velog.io',
      'media.disquiet.io',
      'scontent-ssn1-1.xx.fbcdn.net',
      'storep-phinf.pstatic.net',
    ],
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [428, 768, 1200, 1920],
  },
  webpack: (config) => {
    config.module.rules.push({
      test: /\.svg$/,
      use: ['@svgr/webpack', 'url-loader'],
    });

    return config;
  },
  async redirects() {
    return [
      {
        source: '/review',
        destination: '/blog',
        permanent: false,
      },
      {
        source: '/sopticle',
        destination: '/blog',
        permanent: false,
      },
    ];
  },
};

if (isCloudflarePages) {
  nextConfig.output = 'export';
  nextConfig.images.unoptimized = true;
  // 정적 배포에서는 redirects()를 쓸 수 없어 public/_redirects에서 처리합니다.
  delete nextConfig.redirects;
}

module.exports = nextConfig;
