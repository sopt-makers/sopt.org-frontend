import styled from '@emotion/styled';
import { colorBg, colorFg, spacing, typography } from '@sopt-mds/design-tokens';
import { media } from '@src/lib/styles/breakpoints';

export const Root = styled.p`
  display: flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;

  ${media.desktop} {
    padding-top: 4px;
  }

  ${media.desktopLarge} {
    padding-top: 4px;
  }

  ${media.mobile} {
    padding-left: ${spacing.s4};
  }

  transition: opacity 0.2s ease;

  &[data-placeholder='true'] {
    opacity: 0.5;
  }
`;

export const Count = styled.span<{ color: string }>`
  color: ${({ color }) => color};
  ${typography.heading2}

  ${media.mobile} {
    ${typography.title3}
  }
`;

export const Unit = styled.span`
  color: ${colorFg.neutral.subtle};
  ${typography.title5}

  ${media.mobile} {
    ${typography.heading4}
  }
`;

export const Skeleton = styled.div`
  width: 132px;
  height: 36px;
  margin-top: 4px;
  border-radius: 8px;
  background-color: ${colorBg.neutral.ghost};
`;
