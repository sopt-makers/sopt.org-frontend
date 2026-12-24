import type { GetStaticProps } from 'next';
import { DehydratedState, HydrationBoundary, QueryClient, dehydrate } from '@tanstack/react-query';
import { remoteAdminAPI } from '@src/lib/api/remote/admin';
import AboutPage from '@src/views/AboutPage';

interface AboutProps {
  dehydratedState: DehydratedState;
}

export default function About({ dehydratedState }: AboutProps) {
  return (
    <HydrationBoundary state={dehydratedState}>
      <AboutPage />
    </HydrationBoundary>
  );
}

// 모집 페이지와 같은 방식으로, 빌드할 때 받은 데이터를 HTML에 넣습니다.
export const getStaticProps: GetStaticProps<AboutProps> = async () => {
  const queryClient = new QueryClient();
  await queryClient.prefetchQuery({
    queryKey: ['homepage', 'about'],
    queryFn: remoteAdminAPI.getAboutpage,
  });

  return { props: { dehydratedState: dehydrate(queryClient) } };
};
