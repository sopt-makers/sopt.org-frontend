import { useRouter } from 'next/router';
import { keepPreviousData, useInfiniteQuery } from '@tanstack/react-query';
import { api } from '@src/lib/api';
import {
  PROJECT_PAGE_SIZE,
  ProjectListFilter,
  ProjectStatusTab,
} from '@src/views/ProjectPage/constants/projectList';

const INIT_PAGE = 1;

export const useGetInfiniteProjectList = ({
  status,
  category,
  platform,
  generation,
}: ProjectListFilter) => {
  const router = useRouter();

  return useInfiniteQuery({
    queryKey: ['getInfiniteProjectList', status, category, platform, generation],
    queryFn: ({ pageParam }) =>
      api.projectAPI.getProjectList({
        pageNo: pageParam,
        category,
        platform,
        generation: generation ?? undefined,
        isFounding: status === ProjectStatusTab.FOUNDING || undefined,
        isAvailable: status === ProjectStatusTab.OPERATING || undefined,
        limit: PROJECT_PAGE_SIZE,
      }),
    initialPageParam: INIT_PAGE,
    getNextPageParam: (lastPage) => (lastPage.hasNextPage ? lastPage.currentPage + 1 : undefined),
    enabled: router.isReady,
    placeholderData: keepPreviousData,
  });
};
