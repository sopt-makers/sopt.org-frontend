import { PATHS } from '@src/lib/constants/routes';
import { ProjectType } from '@src/lib/types/project';
import * as S from './style';

interface ProjectListItemProps {
  project: ProjectType;
  mainColor: string;
}

export default function ProjectListItem({ project, mainColor }: ProjectListItemProps) {
  const statuses = [
    project.isAvailable && '서비스 운영 중',
    project.isFounding && '창업 중',
  ].filter(Boolean);

  return (
    <S.Item href={`${PATHS.PROJECT}/${project.id}`}>
      <S.Logo src={project.logoImage} alt="" loading="lazy" />
      <S.Info>
        <S.Details>
          <S.TitleRow>
            <S.Name>{project.name}</S.Name>
            <S.Platforms>{project.serviceType.join(' ∙ ')}</S.Platforms>
          </S.TitleRow>
          <S.Summary>{project.summary}</S.Summary>
        </S.Details>
        {statuses.length > 0 && (
          <S.StatusList>
            {statuses.map((status) => (
              <S.Status key={String(status)}>
                <S.StatusDot color={mainColor} />
                {status}
              </S.Status>
            ))}
          </S.StatusList>
        )}
      </S.Info>
    </S.Item>
  );
}
