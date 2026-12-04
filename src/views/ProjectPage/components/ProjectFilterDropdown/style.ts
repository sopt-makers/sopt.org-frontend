import styled from '@emotion/styled';
import { colorBg, colorFg, colorStroke, typography } from '@sopt-mds/design-tokens';
import { ReactComponent as IcChevronDown } from '@src/assets/icons/ic_chevron_down_14.svg';
import Dropdown from '@src/components/common/Dropdown';
import { media } from '@src/lib/styles/breakpoints';

export const Container = styled(Dropdown.Container)`
  position: relative;
`;

export const ChevronIcon = styled(IcChevronDown)`
  flex-shrink: 0;
  transition: transform 0.2s ease;
`;

export const Label = styled.span<{ $color?: string }>`
  color: ${({ $color }) => $color ?? colorFg.neutral.default};
`;

export const Trigger = styled(Dropdown.Trigger)`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  height: 42px;
  padding: 10px 20px;
  border: 1px solid ${colorStroke.neutral.subtle};
  background-color: ${colorBg.neutral.ghost};
  ${typography.label2}
  white-space: nowrap;
  cursor: pointer;
  transition: background-color 0.2s ease;

  &:hover {
    background-color: ${colorBg.layer.defaultHover};
  }

  &[data-filtered='true'] {
    border-color: ${colorStroke.neutral.default};
  }

  &[data-open='true'] ${ChevronIcon} {
    transform: rotate(180deg);
  }

  ${media.mobile} {
    padding: 10px 12px;
  }
`;

export const Menu = styled(Dropdown.Menu)`
  position: absolute;
  top: calc(100% + 4px);
  right: 0;
  z-index: 10;
  min-width: 100%;
  max-height: 320px;
  overflow-y: auto;
  padding: 6px 0;
  border: 1px solid ${colorStroke.neutral.subtle};
  background-color: ${colorBg.neutral.ghost};
`;

export const Item = styled(Dropdown.Item)`
  padding: 10px 20px;
  color: ${colorFg.neutral.subtle};
  ${typography.label2}
  white-space: nowrap;
  cursor: pointer;
  outline: none;

  &:hover,
  &:focus-visible {
    background-color: ${colorBg.neutral.ghostHover};
  }

  &[aria-selected='true'] {
    color: ${colorFg.neutral.bold};
  }
`;
