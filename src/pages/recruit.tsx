import type { GetStaticProps } from 'next';
import { DehydratedState, HydrationBoundary, QueryClient, dehydrate } from '@tanstack/react-query';
import { remoteAdminAPI } from '@src/lib/api/remote/admin';
import RecruitPage from '@src/views/RecruitPage';

interface RecruitProps {
  dehydratedState: DehydratedState;
}

export default function Recruit({ dehydratedState }: RecruitProps) {
  return (
    <HydrationBoundary state={dehydratedState}>
      <RecruitPage />
    </HydrationBoundary>
  );
}

// 정적 배포(output: 'export')라 빌드할 때 한 번만 실행됩니다.
// prefetchQuery는 실패해도 에러를 던지지 않아, API가 응답하지 않으면 기존처럼 브라우저에서 조회합니다.
export const getStaticProps: GetStaticProps<RecruitProps> = async () => {
  const queryClient = new QueryClient();
  await queryClient.prefetchQuery({
    queryKey: ['homepage/recruit'],
    queryFn: remoteAdminAPI.getRecruitpage,
  });

  return { props: { dehydratedState: dehydrate(queryClient) } };
};
