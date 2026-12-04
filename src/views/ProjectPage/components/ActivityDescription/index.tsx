import { projectCategoryDescription } from '@src/lib/constants/project';
import { ProjectCategoryType } from '@src/lib/types/project';
import * as S from './style';

interface ActivityDescriptionProps {
  category: ProjectCategoryType;
}

export default function ActivityDescription({ category }: ActivityDescriptionProps) {
  if (category === ProjectCategoryType.ALL) return null;

  return (
    <S.Box>
      <S.Text>{projectCategoryDescription[category]}</S.Text>
    </S.Box>
  );
}
