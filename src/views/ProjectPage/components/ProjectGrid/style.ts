import styled from '@emotion/styled';
import { colorBg, colorFg, colorStroke, typography } from '@sopt-mds/design-tokens';
import { media } from '@src/lib/styles/breakpoints';

export const Grid = styled.div`
  --featured-width: 100%;

  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 64px 24px;
  align-items: start;
  width: 100%;

  ${media.tablet} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 48px 24px;
  }

  ${media.mobile} {
    grid-template-columns: minmax(0, 1fr);
    gap: 0;
  }

  transition: opacity 0.2s ease;

  &[data-placeholder='true'] {
    opacity: 0.5;
  }
`;

export const Sentinel = styled.div`
  width: 100%;
  height: 1px;
`;

export const SpinnerWrapper = styled.div`
  display: flex;
  justify-content: center;
  width: 100%;
  padding-top: 50px;
`;

export const Empty = styled.p`
  width: 100%;
  padding: 120px 0;
  color: ${colorFg.neutral.subtle};
  ${typography.title5}
  text-align: center;
`;

export const SkeletonCard = styled.div`
  display: flex;
  flex-direction: column;
  gap: 28px;

  ${media.mobile} {
    flex-direction: row;
    gap: 12px;
    padding: 20px 0;
    border-bottom: 1px solid ${colorStroke.neutral.subtle};
  }
`;

export const SkeletonImage = styled.div`
  width: 100%;
  aspect-ratio: 3 / 2;
  border-radius: 12px;
  background-color: ${colorBg.neutral.ghost};

  ${media.mobile} {
    flex-shrink: 0;
    width: 48px;
    aspect-ratio: 1;
  }
`;

export const SkeletonBody = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 12px;
  padding: 0 12px;

  ${media.mobile} {
    gap: 8px;
    padding: 0;
  }
`;

export const SkeletonText = styled.div`
  width: 60%;
  height: 24px;
  border-radius: 6px;
  background-color: ${colorBg.neutral.ghost};

  &[data-short] {
    width: 85%;
    height: 20px;
  }
`;
