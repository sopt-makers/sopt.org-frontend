import { useRouter } from 'next/router';
import { css } from '@emotion/react';
import useBrandingColor from '@src/components/Header/useBrandingColor';
import PageLayout from '@src/components/common/PageLayout';
import Tab from '@src/components/common/Tab';
import { useGeneration } from '@src/hooks/useGeneration';
import { DEFAULT_COLOR } from '@src/lib/constants/brandingColor';
import {
  activeProjectCategoryList,
  activeProjectPlatformList,
  projectCategoryLabel,
  projectPlatformLabel,
} from '@src/lib/constants/project';
import { ProjectCategoryType, ProjectPlatformType } from '@src/lib/types/project';
import ActivityDescription from './components/ActivityDescription';
import ProjectCount from './components/ProjectCount';
import ProjectFilterDropdown from './components/ProjectFilterDropdown';
import ProjectGrid from './components/ProjectGrid';
import {
  ALL_GENERATION,
  FIRST_PROJECT_GENERATION,
  ProjectListFilter,
  ProjectStatusTab,
  projectStatusDescription,
  projectStatusTabLabel,
  projectStatusTabList,
  projectStatusTitle,
} from './constants/projectList';
import S from './styles';

const getGenerationLabel = (value: string) => (value === ALL_GENERATION ? '전체' : `${value}기`);

const parseEnum = <T extends string>(value: unknown, list: T[], fallback: T): T =>
  list.includes(value as T) ? (value as T) : fallback;

function Projects() {
  const router = useRouter();
  const { data: brandingColor } = useBrandingColor();
  const currentGeneration = useGeneration() ?? 0;

  const mainColor = `#${brandingColor?.main || DEFAULT_COLOR}`;

  const generation = Number(router.query.generation);
  const filter: ProjectListFilter = {
    status: parseEnum(router.query.status, projectStatusTabList, ProjectStatusTab.ALL),
    category: parseEnum(router.query.category, activeProjectCategoryList, ProjectCategoryType.ALL),
    platform: parseEnum(router.query.platform, activeProjectPlatformList, ProjectPlatformType.ALL),
    generation: generation >= FIRST_PROJECT_GENERATION ? generation : null,
  };

  const generationOptions = [
    ALL_GENERATION,
    ...Array.from({ length: currentGeneration - FIRST_PROJECT_GENERATION + 1 }, (_, index) =>
      String(currentGeneration - index),
    ),
  ];

  const updateQuery = (updates: Record<string, string>) => {
    router.push({ pathname: router.pathname, query: { ...router.query, ...updates } }, undefined, {
      shallow: true,
      scroll: false,
    });
  };

  return (
    <PageLayout
      showScrollTopButton
      moreStyle={css`
        overflow-x: hidden;
      `}
    >
      <S.Root>
        <S.ContentWrapper>
          <S.Header>
            <S.TitleGroup>
              <S.Title>{projectStatusTitle[filter.status]} Projects</S.Title>
              <S.Description>{projectStatusDescription[filter.status]}</S.Description>
            </S.TitleGroup>
            <Tab.Container
              selectedTab={filter.status}
              onSelect={(status) => updateQuery({ status })}
            >
              <S.TabList aria-label="프로젝트 상태">
                {projectStatusTabList.map((tab) => (
                  <S.TabItem key={tab} value={tab}>
                    {projectStatusTabLabel[tab]}
                  </S.TabItem>
                ))}
              </S.TabList>
            </Tab.Container>
          </S.Header>

          <S.ListBody>
            <S.Toolbar>
              <S.ToolbarRow>
                <ProjectCount filter={filter} mainColor={mainColor} />
                <S.FilterGroup>
                  <ProjectFilterDropdown
                    baseLabel="활동"
                    baseValue={ProjectCategoryType.ALL}
                    options={activeProjectCategoryList}
                    getLabel={(category) => projectCategoryLabel[category]}
                    selectedValue={filter.category}
                    onSelect={(category) => updateQuery({ category })}
                    mainColor={mainColor}
                  />
                  <ProjectFilterDropdown
                    baseLabel="기수"
                    baseValue={ALL_GENERATION}
                    options={generationOptions}
                    getLabel={getGenerationLabel}
                    selectedValue={filter.generation ? String(filter.generation) : ALL_GENERATION}
                    onSelect={(generation) => updateQuery({ generation })}
                    mainColor={mainColor}
                  />
                  <ProjectFilterDropdown
                    baseLabel="플랫폼"
                    baseValue={ProjectPlatformType.ALL}
                    options={activeProjectPlatformList}
                    getLabel={(platform) => projectPlatformLabel[platform]}
                    selectedValue={filter.platform}
                    onSelect={(platform) => updateQuery({ platform })}
                    mainColor={mainColor}
                  />
                </S.FilterGroup>
              </S.ToolbarRow>
              <ActivityDescription category={filter.category} />
            </S.Toolbar>

            <ProjectGrid filter={filter} mainColor={mainColor} />
          </S.ListBody>
        </S.ContentWrapper>
      </S.Root>
    </PageLayout>
  );
}

export default Projects;
