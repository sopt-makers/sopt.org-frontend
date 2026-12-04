import { useCallback } from 'react';
import { useMediaQuery } from 'react-responsive';
import OvalSpinner from '@src/components/common/OvalSpinner';
import ProjectCard from '@src/components/common/ProjectCard';
import useIntersectionObserver from '@src/hooks/useIntersectionObserver';
import { breakpoints } from '@src/lib/styles/breakpoints';
import ProjectListItem from '@src/views/ProjectPage/components/ProjectListItem';
import { PROJECT_PAGE_SIZE, ProjectListFilter } from '@src/views/ProjectPage/constants/projectList';
import { useGetInfiniteProjectList } from '@src/views/ProjectPage/hooks/useGetInfiniteProjectList';
import * as S from './style';

const IMAGE_RATIO = 256 / 384;
const OBSERVER_OPTIONS: IntersectionObserverInit = { rootMargin: '0px 0px 400px 0px' };

const noop = () => undefined;

interface ProjectGridProps {
  filter: ProjectListFilter;
  mainColor: string;
}

export default function ProjectGrid({ filter, mainColor }: ProjectGridProps) {
  const {
    data,
    isPending,
    isError,
    isPlaceholderData,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
  } = useGetInfiniteProjectList(filter);
  const isMobile = useMediaQuery({ maxWidth: breakpoints.tablet - 1 });

  const handleIntersect = useCallback(
    (entry: IntersectionObserverEntry) => {
      if (entry.isIntersecting && hasNextPage && !isFetchingNextPage && !isPlaceholderData) {
        fetchNextPage();
      }
    },
    [hasNextPage, isFetchingNextPage, isPlaceholderData, fetchNextPage],
  );
  const sentinelRef = useIntersectionObserver(handleIntersect, OBSERVER_OPTIONS);

  if (isPending) return <ProjectGridSkeleton />;
  if (isError) return <S.Empty>프로젝트를 불러오지 못했어요.</S.Empty>;

  const projects = data.pages.flatMap((page) => page.data);

  if (projects.length === 0) {
    return <S.Empty>조건에 맞는 프로젝트가 없어요.</S.Empty>;
  }

  return (
    <>
      <S.Grid data-placeholder={isPlaceholderData}>
        {projects.map((project) =>
          isMobile ? (
            <ProjectListItem key={project.id} project={project} mainColor={mainColor} />
          ) : (
            <ProjectCard
              key={project.id}
              project={project}
              isFeatured
              isClone={false}
              mainColor={mainColor}
              onSelect={noop}
              imageRatio={IMAGE_RATIO}
            />
          ),
        )}
      </S.Grid>
      <S.Sentinel ref={sentinelRef} aria-hidden />
      {isFetchingNextPage && (
        <S.SpinnerWrapper>
          <OvalSpinner />
        </S.SpinnerWrapper>
      )}
    </>
  );
}

function ProjectGridSkeleton() {
  return (
    <S.Grid aria-hidden>
      {Array.from({ length: PROJECT_PAGE_SIZE }, (_, index) => (
        <S.SkeletonCard key={index}>
          <S.SkeletonImage />
          <S.SkeletonBody>
            <S.SkeletonText />
            <S.SkeletonText data-short />
          </S.SkeletonBody>
        </S.SkeletonCard>
      ))}
    </S.Grid>
  );
}
