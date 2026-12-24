import styled from '@emotion/styled';
import { useQuery } from '@tanstack/react-query';
import { Suspense, createContext } from 'react';
import PageLayout from '@src/components/common/PageLayout';
import useMounted from '@src/hooks/useMounted';
import useRecruitmentSchedule from '@src/hooks/useRecruitmentSchedule';
import { remoteAdminAPI } from '@src/lib/api/remote/admin';
import { GetRecruitpageResponse } from '@src/lib/types/admin';
import { getNotificationRecruitment } from '@src/lib/utils/recruitment';
import ApplySection from './components/ApplySection';
import ChapterInfo from './components/ChapterInfo';
import Contact from './components/Contact';
import FaqInfo from './components/FAQ';
import NotificationSection from './components/NotificationSection';
import RecruiteeInfo from './components/RecruteeInfo';
import Schedule from './components/Schedule';

// const FaqInfo = lazy(() => import('./components/FAQ'));
// const Contact = lazy(() => import('./components/Contact'));
// const BottomLogo = lazy(() => import('./components/BottomLogo'));

export const BrandingColorContext = createContext({
  main: '',
});
function Recruit() {
  const { data: adminData } = useQuery<GetRecruitpageResponse>({
    queryKey: ['homepage/recruit'],
    queryFn: remoteAdminAPI.getRecruitpage,
    // HTML에는 빌드 시점 데이터가 들어 있어, 접속할 때 항상 최신 내용을 다시 받아옵니다.
    refetchOnMount: 'always',
  });

  // 모집 상태와 일정은 보는 시각과 시간대에 따라 달라져, HTML에 넣지 않고 브라우저에서 그립니다.
  const isMounted = useMounted();

  const { activeRecruitment, ybRecruitment, now } = useRecruitmentSchedule(
    adminData?.recruitSchedule,
  );
  const selectedSchedule = activeRecruitment ?? ybRecruitment;

  if (!adminData) return null;
  const notificationRecruitment = getNotificationRecruitment(
    adminData.generation,
    now,
    ybRecruitment?.schedule,
  );
  return (
    <PageLayout showScrollTopButton>
      <BrandingColorContext.Provider value={adminData.brandingColor}>
        <Root>
          {!isMounted ? (
            <HeroPlaceholder />
          ) : activeRecruitment ? (
            <ApplySection
              headerImg={adminData.recruitHeaderImage}
              generation={adminData.generation}
            />
          ) : (
            <NotificationSection generation={notificationRecruitment.generation} />
          )}
          <ContentWrapper>
            <RecruiteeInfo />
            <ChapterInfo info={adminData.recruitPartCurriculum} generation={adminData.generation} />
            {isMounted && selectedSchedule && <Schedule info={selectedSchedule} />}
            <Suspense>
              <FaqInfo info={adminData.recruitQuestion} />
            </Suspense>
            <Contact />
          </ContentWrapper>
          {/* <BottomLogo /> */}
        </Root>
      </BrandingColorContext.Provider>
    </PageLayout>
  );
}

const Root = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 100vh;
  margin: 0 auto;

  background-color: #101111;
`;

// 모집 상태가 정해지기 전에 아래 내용이 밀리지 않도록 NotificationSection과 같은 높이를 둡니다.
const HeroPlaceholder = styled.div`
  height: 700px;

  /* 태블릿, 모바일 뷰 */
  @media (max-width: 81.1875rem) {
    height: 440px;
  }
`;

const ContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 180px;

  width: 1200px;
  padding: 100px 0;

  /* 태블릿 뷰 */
  @media (max-width: 81.1875rem) and (min-width: 47.875rem) {
    width: 700px;
    gap: 120px;
  }
  /* 모바일 뷰 */
  @media (max-width: 47.86875rem) {
    width: 360px;
    gap: 80px;
  }
`;

export default Recruit;
