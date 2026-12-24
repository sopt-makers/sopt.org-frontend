import Head from 'next/head';
import { PageSeo, SITE_URL } from '@src/lib/constants/seo';

const OG_IMAGE_URL = `${SITE_URL}/39th_og.png`;

// key가 같은 태그는 나중에 렌더된 것만 남으므로, _app의 기본값을 페이지에서 덮어쓸 수 있습니다.
function SEO({ title, description, path }: PageSeo) {
  const url = path && `${SITE_URL}${path}`;

  return (
    <Head>
      <title>{title}</title>
      <meta key="description" name="description" content={description} />
      {url && <link key="canonical" rel="canonical" href={url} />}

      {/*  Twitter */}
      <meta key="twitter:title" name="twitter:title" content={title} />
      <meta key="twitter:description" name="twitter:description" content={description} />
      <meta key="twitter:card" property="twitter:card" content="website" />
      <meta key="twitter:site" property="twitter:site" content="https://sopt.org/" />
      <meta key="twitter:image" name="twitter:image" content={OG_IMAGE_URL} />
      <meta key="twitter:image:alt" name="twitter:image:alt" content="SOPT 공식 홈페이지 이미지" />

      {/*  Open Graph */}
      <meta key="og:type" property="og:type" content="website" />
      <meta key="og:locale" property="og:locale" content="ko_KR" />
      <meta key="og:url" property="og:url" content={url ?? SITE_URL} />
      <meta key="og:title" property="og:title" content={title} />
      <meta key="og:site_name" property="og:site_name" content="SOPT 공식 홈페이지" />
      <meta key="og:description" property="og:description" content={description} />
      <meta key="og:image" property="og:image" content={OG_IMAGE_URL} />
      <meta key="og:image:alt" property="og:image:alt" content="SOPT 공식 홈페이지 이미지" />
    </Head>
  );
}

export default SEO;
