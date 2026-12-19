import styled from '@emotion/styled';
import { IconChevronDown } from '@sopt-makers/icons';
import { SelectV2 } from '@sopt-makers/ui';
import { colorBg, colorFg, colorStroke, radius, spacing, typography } from '@sopt-mds/design-tokens';
import { media } from '@src/lib/styles/breakpoints';

const PLATFORM_WIDTH = 106;
const MENU_WIDTH = 160;
export const MENU_OFFSET = parseFloat(spacing.s10);
const MOBILE_FILTER_WIDTH = `calc((100vw - 2 * ${spacing.s20} - 2 * ${spacing.s8}) / 3)`;

export const Container = styled.div`
  display: flex;

  ${media.mobile} {
    flex: 1;
  }
`;

export const Chevron = styled(IconChevronDown)`
  width: 20px;
  height: 20px;
  transition: transform 150ms ease;
`;

export const TriggerContent = styled.span<{ $alignEnd: boolean }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: ${({ $alignEnd }) => ($alignEnd ? PLATFORM_WIDTH : 100)}px;
  height: 46px;
  padding: ${spacing.s12} ${spacing.s16};
  border-radius: ${radius.r10};
  background: ${colorBg.neutral.ghost};
  color: ${colorFg.neutral.bold};

  &[data-open='true'] {
    box-shadow: 0 0 0 1px ${colorStroke.neutral.defaultFocused};

    ${Chevron} {
      transform: rotate(180deg);
    }
  }

  ${media.mobile} {
    width: ${MOBILE_FILTER_WIDTH};
    padding: ${spacing.s12} ${spacing.s10} ${spacing.s12} ${spacing.s12};
  }
`;

export const Label = styled.span`
  white-space: nowrap;
  ${typography.label2}

  &[data-filtered='false'] {
    color: ${colorFg.neutral.subtle};
  }
`;

export const Options = styled.ul`
  display: grid;
  gap: ${spacing.s6};
`;

export const Menu = styled(SelectV2.Menu)<{ $alignEnd: boolean }>`
  && {
    width: ${MENU_WIDTH}px;
    z-index: 101;
    margin-left: ${({ $alignEnd }) => ($alignEnd ? PLATFORM_WIDTH - MENU_WIDTH : 0)}px;
    background: ${colorBg.neutral.ghost};
    animation-duration: 150ms;
    transition: none;

    ${media.mobile} {
      margin-left: ${({ $alignEnd }) =>
        $alignEnd ? `calc(${MOBILE_FILTER_WIDTH} - ${MENU_WIDTH}px)` : 0};
    }
  }
`;

export const Item = styled(SelectV2.MenuItem)`
  && {
    padding: ${spacing.s10} ${spacing.s12};
    color: ${colorFg.neutral.bold};
    ${typography.label2}

    &:focus-visible {
      background: ${colorBg.neutral.ghostHover};
    }
  }
`;
