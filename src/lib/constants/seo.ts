import { PATHS } from '@src/lib/constants/routes';

export const SITE_URL = 'https://www.sopt.org';

export interface PageSeo {
  title: string;
  description: string;
  path?: string;
}

export const DEFAULT_SEO: PageSeo = {
  title: 'SOPT | 대학생 연합 IT 벤처 창업 동아리',
  description:
    'SOPT는 IT와 벤처 창업에 뜻이 있는 대학생들이 모인 국내 최대 규모의 대학생 연합 IT 벤처 창업 동아리입니다.',
};

// 페이지를 추가하면 public/sitemap.xml에도 주소를 추가해 주세요.
const PAGE_SEO: Record<string, PageSeo> = {
  [PATHS.MAIN]: { ...DEFAULT_SEO, path: PATHS.MAIN },
  [PATHS.ABOUT]: {
    title: '소개 | SOPT',
    description: 'SOPT의 핵심 가치와 활동 일정, 파트별 커리큘럼, 임원진을 소개합니다.',
    path: PATHS.ABOUT,
  },
  [PATHS.RECRUIT]: {
    title: '모집 안내 | SOPT',
    description: 'SOPT 모집 대상과 일정, 파트별 커리큘럼, 자주 묻는 질문을 확인해 보세요.',
    path: PATHS.RECRUIT,
  },
  [PATHS.PROJECT]: {
    title: '프로젝트 | SOPT',
    description: 'SOPT에서 만든 웹·앱 서비스와 프로젝트를 소개합니다.',
    path: PATHS.PROJECT,
  },
  [PATHS.BLOG]: {
    title: '블로그 | SOPT',
    description: 'SOPT 서류·면접 후기와 활동 후기, SOPT 이야기를 확인해 보세요.',
    path: PATHS.BLOG,
  },
  [PATHS.SPONSOR]: {
    title: '파트너 | SOPT',
    description: 'SOPT의 파트너를 소개합니다.',
    path: PATHS.SPONSOR,
  },
  [PATHS.RULES]: {
    title: '회칙 | SOPT',
    description: 'SOPT 회칙을 안내합니다.',
    path: PATHS.RULES,
  },
};

export const getPageSeo = (pathname: string): PageSeo => PAGE_SEO[pathname] ?? DEFAULT_SEO;
