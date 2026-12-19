import styled from '@emotion/styled';
import { colorBg, colorFg, spacing, typography } from '@sopt-mds/design-tokens';
import Tab from '@src/components/common/Tab';
import { media } from '@src/lib/styles/breakpoints';

const DESKTOP_HEADER_HEIGHT = 80;
const MOBILE_HEADER_HEIGHT = 48;

const Root = styled.div`
  display: flex;
  justify-content: center;
  width: 100%;
  min-height: 100vh;
  padding: 0 40px;

  ${media.mobile} {
    padding: 0 20px;
  }
`;

const ContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 1200px;
  padding: ${DESKTOP_HEADER_HEIGHT + 99}px 0 157px;

  ${media.tablet} {
    padding: ${DESKTOP_HEADER_HEIGHT + 80}px 0 120px;
  }

  ${media.mobile} {
    padding: ${MOBILE_HEADER_HEIGHT + 40}px 0 80px;
  }
`;

const Header = styled.div`
  display: flex;
  flex-direction: column;
  gap: 44px;
  padding-bottom: 44px;

  ${media.tablet} {
    gap: 32px;
    padding-bottom: 32px;
  }

  ${media.mobile} {
    gap: 24px;
    padding-bottom: 24px;
  }
`;

const TitleGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const Title = styled.h1`
  color: ${colorFg.neutral.bold};
  font-size: 60px;
  font-weight: 700;
  line-height: 78px;
  letter-spacing: -0.02em;

  ${media.tablet} {
    font-size: 48px;
    line-height: 72px;
  }

  ${media.mobile} {
    ${typography.heading1}
  }
`;

const Description = styled.p`
  color: ${colorFg.neutral.subtle};
  ${typography.heading3}

  ${media.mobile} {
    ${typography.heading4}
  }
`;

const TabList = styled(Tab.List)`
  display: flex;
  gap: 18px;
  padding-top: 12px;

  ${media.mobile} {
    gap: 20px;
    padding-top: 0;
  }
`;

const TabItem = styled(Tab.Item)`
  position: relative;
  display: flex;
  justify-content: center;
  width: 180px;
  padding-bottom: 8px;
  color: ${colorFg.neutral.ghost};
  ${typography.heading2}
  white-space: nowrap;
  cursor: pointer;
  transition: color 0.3s ease;

  &::after {
    content: '';
    position: absolute;
    left: 0;
    bottom: 0;
    width: 100%;
    height: 2px;
    border-radius: 1px;
    background-color: ${colorBg.neutral.inverse};
    transform: scaleX(0);
    transition: transform 0.3s ease;
  }

  &[aria-selected='true'] {
    color: ${colorFg.neutral.bold};

    &::after {
      transform: scaleX(1);
    }
  }

  &:hover:not([aria-selected='true']) {
    color: ${colorFg.neutral.default};
  }

  ${media.mobile} {
    width: auto;
    ${typography.title4}
  }
`;

const ListBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: 42px;

  ${media.tablet} {
    gap: 32px;
  }

  ${media.mobile} {
    gap: 24px;
  }
`;

const Toolbar = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;

  ${media.mobile} {
    align-items: flex-start;
  }
`;

const ToolbarRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding-left: 8px;

  ${media.tablet} {
    padding-left: 4px;
  }

  ${media.mobile} {
    display: contents;
  }
`;

const FilterGroup = styled.div`
  display: flex;
  flex-shrink: 0;
  gap: 12px;

  ${media.mobile} {
    order: -1;
    width: 100%;
    gap: ${spacing.s8};
  }
`;

const S = {
  Root,
  ContentWrapper,
  Header,
  TitleGroup,
  Title,
  Description,
  TabList,
  TabItem,
  ListBody,
  Toolbar,
  ToolbarRow,
  FilterGroup,
};
export default S;
