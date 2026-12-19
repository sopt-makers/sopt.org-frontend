import { ProjectCategoryType, ProjectPlatformType } from '@src/lib/types/project';

export const PROJECT_PAGE_SIZE = 12;

export enum ProjectStatusTab {
  ALL = 'ALL',
  FOUNDING = 'FOUNDING',
  OPERATING = 'OPERATING',
}

export const projectStatusTabList: ProjectStatusTab[] = [
  ProjectStatusTab.ALL,
  ProjectStatusTab.FOUNDING,
  ProjectStatusTab.OPERATING,
];

export const projectStatusTabLabel: Record<ProjectStatusTab, string> = {
  [ProjectStatusTab.ALL]: '전체',
  [ProjectStatusTab.FOUNDING]: '창업 중',
  [ProjectStatusTab.OPERATING]: '서비스 이용 가능',
};

export const projectStatusTitle: Record<ProjectStatusTab, string> = {
  [ProjectStatusTab.ALL]: 'All',
  [ProjectStatusTab.FOUNDING]: 'Startup',
  [ProjectStatusTab.OPERATING]: 'Live',
};

export const FIRST_PROJECT_GENERATION = 26;
export const ALL_GENERATION = 'ALL';

export interface ProjectListFilter {
  status: ProjectStatusTab;
  category: ProjectCategoryType;
  platform: ProjectPlatformType;
  generation: number | null;
}
