import PageLayout from '@src/components/common/PageLayout';
import SEO from '@src/components/common/SEO';
import { projectCategoryLabel } from '@src/lib/constants/project';
import { PATHS } from '@src/lib/constants/routes';
import { LinkType, ProjectLinkType } from '@src/lib/types/project';
import { Page404, Page500 } from '@src/views/ErrorPage';
import ProjectImages from './ProjectImages';
import ProjectLinks from './ProjectLinks';
import RelatedProjects from './RelatedProjects';
import StatusBadges from './StatusBadges';
import useGetProjectDetail from './hooks/useGetProjectDetail';
import * as S from './style';

const MEMBER_ROLE_ORDER = [
  'Team Leader',
  'Main PM',
  'PM',
  'Team Improvement',
  'Design',
  'Web',
  'iOS',
  'Android',
  'Server',
];

const getRoleOrder = (role: string) => {
  const order = MEMBER_ROLE_ORDER.indexOf(role);
  return order === -1 ? MEMBER_ROLE_ORDER.length : order;
};

const isServiceLink = ({ title }: ProjectLinkType) =>
  [LinkType.웹사이트, LinkType['앱 스토어'], LinkType['구글 플레이스토어']].includes(title);

export default function ProjectDetailPage() {
  const { project, isError, isNotFound } = useGetProjectDetail();

  if (isNotFound) return <Page404 />;
  if (isError) return <Page500 />;
  if (!project) return;

  const {
    id,
    isFounding,
    isAvailable,
    name,
    logoImage,
    projectImage,
    projectImages,
    thumbnailImage,
    summary,
    serviceType,
    platformTypes,
    generation,
    category,
    detail,
    members,
    links,
  } = project;
  const platforms = serviceType.filter(Boolean).join(' ∙ ');
  const summaryPlatforms = serviceType
    .filter(Boolean)
    .map((type) =>
      type === 'APP' && platformTypes?.length ? `APP (${platformTypes.join(' · ')})` : type,
    )
    .join(' · ');
  const image = projectImage || thumbnailImage;
  const validProjectImages = projectImages?.filter(Boolean) ?? [];
  const images = validProjectImages.length ? validProjectImages : [image];
  const availableLinks = links.filter(({ url }) => /^https?:\/\//i.test(url));
  const serviceLinks = availableLinks.filter(isServiceLink);
  const channelLinks = availableLinks.filter((link) => !isServiceLink(link));
  const hasChannel = channelLinks.length > 0;
  const roles = Array.from(new Set(members.map((member) => member.role))).sort(
    (a, b) => getRoleOrder(a) - getRoleOrder(b),
  );

  return (
    <PageLayout>
      <SEO
        title={`${name} | SOPT 프로젝트`}
        description={summary}
        path={`${PATHS.PROJECT}/${id}`}
      />
      <S.Root>
        <S.Content>
          <S.Hero>
            <StatusBadges isFounding={isFounding} isAvailable={isAvailable} />
            <S.TitleRow>
              <S.Identity>
                <S.Logo>{logoImage && <S.Image src={logoImage} alt="" />}</S.Logo>
                <div>
                  <S.NameRow>
                    <S.Title>{name}</S.Title>
                    <S.TitlePlatform>{platforms}</S.TitlePlatform>
                  </S.NameRow>
                  <S.Summary>{summary}</S.Summary>
                </div>
              </S.Identity>
              <ProjectLinks type="service" links={serviceLinks} />
            </S.TitleRow>
          </S.Hero>

          <S.Body>
            <S.MainColumn>
              <ProjectImages key={id} images={images} name={name} />
              <S.Intro>
                <S.Heading>서비스 소개</S.Heading>
                <S.Description>{detail}</S.Description>
              </S.Intro>
            </S.MainColumn>

            <S.Aside data-has-channel={hasChannel}>
              <S.Facts>
                <section>
                  <S.Label>프로젝트 요약</S.Label>
                  <S.Panel>
                    <S.Row>
                      <S.Term>기수</S.Term>
                      <S.Value>{generation ? generation + '기' : '–'}</S.Value>
                    </S.Row>
                    <S.Row>
                      <S.Term>활동</S.Term>
                      <S.Value>
                        {(category && projectCategoryLabel[category.project]) || '–'}
                      </S.Value>
                    </S.Row>
                    <S.Row>
                      <S.Term>플랫폼</S.Term>
                      <S.Value>{summaryPlatforms || '–'}</S.Value>
                    </S.Row>
                  </S.Panel>
                </section>
                {hasChannel && (
                  <section>
                    <S.Label>프로젝트 채널</S.Label>
                    <ProjectLinks type="channel" links={channelLinks} />
                  </section>
                )}
              </S.Facts>

              {roles.length > 0 && (
                <S.Team>
                  <S.Label>프로젝트 팀원</S.Label>
                  <S.TeamPanel>
                    {roles.map((role) => (
                      <S.TeamRow key={role}>
                        <S.Term>{role}</S.Term>
                        <S.Members>
                          {members
                            .filter((member) => member.role === role)
                            .map((member, index) => (
                              <S.Member key={index} title={member.description}>
                                {member.name}
                              </S.Member>
                            ))}
                        </S.Members>
                      </S.TeamRow>
                    ))}
                  </S.TeamPanel>
                </S.Team>
              )}
            </S.Aside>
          </S.Body>
          <RelatedProjects currentId={id} />
        </S.Content>
      </S.Root>
    </PageLayout>
  );
}
