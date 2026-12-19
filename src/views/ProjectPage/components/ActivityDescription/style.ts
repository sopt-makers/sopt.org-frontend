import styled from '@emotion/styled';
import { colorBg, colorFg, spacing, typography } from '@sopt-mds/design-tokens';
import { media } from '@src/lib/styles/breakpoints';

export const Box = styled.div`
  width: 100%;
  padding: 20px 24px;
  border-radius: 12px;
  background-color: ${colorBg.layer.default};

  ${media.mobile} {
    order: -1;
    padding: ${spacing.s16} ${spacing.s20};
  }
`;

export const Text = styled.p`
  color: ${colorFg.neutral.default};
  ${typography.body2}
`;
