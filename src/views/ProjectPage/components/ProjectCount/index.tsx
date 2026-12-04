import { ProjectListFilter } from '@src/views/ProjectPage/constants/projectList';
import { useGetInfiniteProjectList } from '@src/views/ProjectPage/hooks/useGetInfiniteProjectList';
import * as S from './style';

interface ProjectCountProps {
  filter: ProjectListFilter;
  mainColor: string;
}

export default function ProjectCount({ filter, mainColor }: ProjectCountProps) {
  const { data, isPending, isError, isPlaceholderData } = useGetInfiniteProjectList(filter);

  if (isPending) return <S.Skeleton aria-hidden />;
  if (isError) return null;

  return (
    <S.Root data-placeholder={isPlaceholderData}>
      <S.Count color={mainColor}>{data.pages[0]?.totalCount ?? 0}</S.Count>
      <S.Unit>개의 프로젝트</S.Unit>
    </S.Root>
  );
}
