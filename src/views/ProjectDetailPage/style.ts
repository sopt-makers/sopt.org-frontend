import styled from '@emotion/styled';
import { IconArrowUpRight } from '@sopt-makers/icons';
import { colorBg, colorFg, colorStroke, spacing, typography } from '@sopt-mds/design-tokens';
import Link from 'next/link';
import { media } from '@src/lib/styles/breakpoints';
import { HideScrollbar } from '@src/lib/styles/scrollbar';

const compact = '@media (max-width: 1279px)';

export const Root = styled.main`
  background: ${colorBg.layer.basement};
  color: ${colorFg.neutral.bold};
  overflow-wrap: anywhere;
`;

export const Content = styled.div`
  width: 1200px;
  margin: 0 auto;
  padding: 180px 0 396px;
  ${compact} {
    width: 688px;
    padding: ${spacing.s160} 0 ${spacing.s120};
  }
  ${media.mobile} {
    width: 100%;
    padding: 88px ${spacing.s20} ${spacing.s80};
  }
`;

export const Hero = styled.header`
  display: grid;
  gap: ${spacing.s16};
  padding-left: ${spacing.s4};
  ${compact} {
    padding-left: 0;
  }
`;

export const TitleRow = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: ${spacing.s28};
  ${compact} {
    gap: ${spacing.s24};
  }
  ${media.mobile} {
    gap: ${spacing.s16};
  }
`;

export const Identity = styled.div`
  display: flex;
  align-items: center;
  gap: ${spacing.s24};
  ${media.mobile} {
    align-items: flex-start;
    gap: ${spacing.s16};
  }
`;

export const Logo = styled.div`
  width: 64px;
  height: 64px;
  flex-shrink: 0;
  overflow: hidden;
  border-radius: 12px;
  background: ${colorBg.neutral.default};
`;

export const Image = styled.img`
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
`;

export const NameRow = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  column-gap: ${spacing.s12};
`;

export const Title = styled.h1`
  ${typography.heading1}
  ${media.mobile} {
    ${typography.heading3}
  }
`;

export const Platform = styled.span`
  color: ${colorFg.neutral.subtle};
  ${typography.title5}
  word-spacing: -2px;
`;

export const TitlePlatform = styled(Platform)`
  ${media.mobile} {
    ${typography.body2}
  }
`;

export const Summary = styled.p`
  margin-top: ${spacing.s4};
  color: ${colorFg.neutral.subtle};
  ${typography.heading4}
  ${media.mobile} {
    ${typography.body2}
  }
`;

export const ServiceLinks = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: ${spacing.s16};
  ${compact} {
    gap: ${spacing.s12};
  }
  ${media.mobile} {
    gap: ${spacing.s8};
  }
`;

export const ChannelLinks = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: ${spacing.s12};
`;

export const ServiceLink = styled.a`
  display: inline-flex;
  justify-content: center;
  align-items: center;
  gap: ${spacing.s8};
  height: 48px;
  padding: 0 18px;
  border: 0.5px solid ${colorStroke.neutral.default};
  border-radius: 10px;
  ${typography.label1}
  &:hover, &:focus-visible {
    background: ${colorBg.neutral.ghost};
  }
  ${media.mobile} {
    height: 32px;
    padding: 0 ${spacing.s12};
    border-radius: 6px;
    ${typography.label3}
  }
`;

export const LinkLabel = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 3px;
  ${media.mobile} {
    gap: 0;
  }
`;

export const ExternalArrow = styled(IconArrowUpRight)`
  width: 20px;
  height: 20px;
  ${media.mobile} {
    width: 16px;
    height: 16px;
  }
`;

export const ChannelLink = styled.a`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: ${spacing.s8};
  width: 88px;
  height: 88px;
  border: 1px solid ${colorStroke.neutral.subtle};
  border-radius: 16px;
  background: ${colorBg.layer.default};
  color: ${colorFg.neutral.default};
  ${typography.body3}
  &:hover, &:focus-visible {
    background: ${colorBg.neutral.ghostHover};
  }
  ${media.mobile} {
    width: 78px;
    height: 78px;
  }
`;

export const Badge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: ${spacing.s6};
  padding: ${spacing.s4} ${spacing.s8};
  border-radius: 8px;
  background: ${colorBg.neutral.subtle};
  ${typography.label4}
  &::before {
    content: '';
    width: 4px;
    height: 4px;
    border-radius: 1px;
    background: #7cf2d2;
  }
`;

export const Badges = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 9px;
  &[data-overlay='true'] {
    position: absolute;
    left: 16px;
    bottom: 16px;
    gap: ${spacing.s8};
    ${Badge} {
      gap: ${spacing.s4};
      border-radius: 4px;
      background: ${colorBg.dim.default};
    }
    ${Badge}[data-operating] {
      order: -1;
    }
    ${Badge}::before {
      width: 6px;
      height: 6px;
      border-radius: 50%;
    }
    ${media.mobile} {
      display: none;
    }
  }
`;

export const Body = styled.div`
  display: grid;
  grid-template-columns: 690px 460px;
  align-items: start;
  gap: 50px;
  margin-top: 54px;
  ${compact} {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    margin-top: ${spacing.s40};
    gap: ${spacing.s40};
  }
  ${media.mobile} {
    margin-top: ${spacing.s32};
    gap: ${spacing.s32};
  }
`;

export const MainColumn = styled.div`
  display: grid;
  gap: 86px;
  ${compact} {
    display: contents;
  }
`;

export const Aside = styled.div`
  display: grid;
  gap: 184px;
  &[data-has-channel='false'] {
    gap: 338px;
  }
  ${compact} {
    display: contents;
  }
`;

export const Cover = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 690 / 388;
  border-radius: 12px;
  overflow: hidden;
  background: ${colorBg.neutral.ghost};
  ${media.mobile} {
    aspect-ratio: 280 / 157;
  }
`;

export const Slides = styled(HideScrollbar)`
  position: relative;
  display: flex;
  height: 100%;
  overflow-x: auto;
  overscroll-behavior-x: none;
  scroll-snap-type: x mandatory;
`;

export const Slide = styled.img`
  flex: 0 0 100%;
  width: 100%;
  height: 100%;
  object-fit: cover;
  scroll-snap-align: start;
`;

export const Facts = styled.div`
  display: grid;
  gap: ${spacing.s32};
  ${compact} {
    order: 1;
  }
`;

export const Intro = styled.section`
  ${compact} {
    order: 2;
  }
`;

export const Heading = styled.h2`
  ${typography.heading2}
  ${media.mobile} {
    ${typography.heading3}
  }
`;

export const Description = styled.p`
  margin-top: ${spacing.s24};
  white-space: pre-wrap;
  color: ${colorFg.neutral.default};
  ${typography.body1}
  ${media.mobile} {
    margin-top: ${spacing.s16};
    ${typography.body2}
  }
`;

export const Label = styled.h2`
  margin-bottom: ${spacing.s12};
  color: ${colorFg.neutral.subtle};
  ${typography.body2}
  ${compact} {
    margin-bottom: ${spacing.s10};
  }
  ${media.mobile} {
    ${typography.label4}
  }
`;

export const Panel = styled.dl`
  display: grid;
  gap: ${spacing.s8};
  padding: ${spacing.s16} ${spacing.s20};
  border-radius: 8px;
  border: 1px solid ${colorStroke.neutral.subtle};
  background: ${colorBg.layer.default};
`;

export const Row = styled.div`
  display: grid;
  grid-template-columns: 80px minmax(0, 1fr);
  align-items: center;
  column-gap: ${spacing.s40};
  ${typography.body1}
  ${media.mobile} {
    ${typography.body2}
  }
`;

export const Term = styled.dt`
  color: ${colorFg.neutral.default};
  ${compact} {
    color: ${colorFg.neutral.subtle};
  }
`;

export const Value = styled.dd`
  color: ${colorFg.neutral.bold};
  ${typography.title5}
  ${media.mobile} {
    ${typography.body2}
  }
`;

export const Team = styled.section`
  ${compact} {
    order: 3;
  }
`;

export const TeamPanel = styled(Panel)`
  padding: ${spacing.s20};
  gap: ${spacing.s12};
  ${media.mobile} {
    padding: ${spacing.s16} ${spacing.s20};
  }
`;

export const TeamRow = styled(Row)`
  grid-template-columns: 96px minmax(0, 1fr);
  align-items: start;
  column-gap: ${spacing.s24};
`;

export const Members = styled.dd`
  display: flex;
  flex-wrap: wrap;
  gap: ${spacing.s8};
`;

export const Member = styled.span`
  padding: ${spacing.s2} ${spacing.s8};
  background: ${colorBg.neutral.ghost};
  border-radius: 4px;
  color: ${colorFg.neutral.bold};
  ${typography.body2}
  ${media.mobile} {
    ${typography.body3}
  }
`;

export const Related = styled.section`
  margin-top: 342px;
  ${compact} {
    margin-top: ${spacing.s120};
  }
  ${media.mobile} {
    margin-top: ${spacing.s80};
  }
`;

export const RelatedHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: ${spacing.s16};
`;

export const Caption = styled.p`
  margin-top: ${spacing.s4};
  color: ${colorFg.neutral.default};
  ${typography.body2}
`;

export const Controls = styled.div`
  display: flex;
  gap: ${spacing.s8};
  &[data-count='1'] {
    display: none;
  }
  @media (min-width: 768px) {
    &[data-count='2'] {
      display: none;
    }
  }
  @media (min-width: 1280px) {
    &[data-count='3'] {
      display: none;
    }
  }
`;

export const Arrow = styled.button`
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  padding: 5px ${spacing.s4} 5px ${spacing.s6};
  border-radius: 50%;
  color: ${colorFg.neutral.bold};
  background: ${colorBg.neutral.ghost};
  cursor: pointer;
  &:focus-visible {
    outline: 2px solid currentColor;
  }
  &:disabled {
    color: ${colorFg.neutral.defaultDisabled};
    cursor: default;
  }
  &:enabled:hover {
    background: ${colorBg.neutral.ghostHover};
  }
`;

export const ImageArrow = styled(Arrow)`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  &[data-direction='prev'] {
    left: ${spacing.s16};
  }
  &[data-direction='next'] {
    right: ${spacing.s16};
  }
  ${media.mobile} {
    display: none;
  }
`;

export const ImageCounter = styled.span`
  position: absolute;
  right: ${spacing.s16};
  bottom: ${spacing.s16};
  padding: ${spacing.s4} ${spacing.s10};
  border-radius: 999px;
  background: ${colorBg.dim.default};
  color: ${colorFg.neutral.bold};
  ${typography.label2}
  ${media.mobile} {
    right: ${spacing.s12};
    bottom: ${spacing.s12};
    ${typography.label4}
  }
`;

export const Track = styled.div`
  position: relative;
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: calc((100% - 48px) / 3);
  gap: ${spacing.s24};
  margin-top: ${spacing.s40};
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  ${compact} {
    grid-auto-columns: calc((100% - 24px) / 2);
  }
  ${media.mobile} {
    grid-auto-columns: 100%;
    margin-top: ${spacing.s24};
  }
`;

export const Card = styled(Link)`
  scroll-snap-align: start;
  min-width: 0;
  &:hover ${Image}, &:focus-visible ${Image} {
    transform: scale(1.06);
  }
  &:focus-visible {
    outline-offset: -2px;
  }
`;

export const Thumbnail = styled.div`
  position: relative;
  overflow: hidden;
  height: 256px;
  border-radius: 12px;
  background: ${colorBg.neutral.ghost};
  ${Image} {
    transition: transform 0.2s ease-out;
  }
  ${media.mobile} {
    height: 192px;
    border-radius: 8px;
  }
`;

export const CardDetails = styled.div`
  padding: ${spacing.s28} ${spacing.s12} 0;
  ${media.mobile} {
    padding-top: 18px;
  }
`;

export const CardTitle = styled.h3`
  ${typography.heading2}
  ${media.mobile} {
    ${typography.title5}
  }
`;

export const CardPlatform = styled(Platform)`
  ${media.mobile} {
    ${typography.body3}
  }
`;

export const CardSummary = styled.p`
  margin-top: ${spacing.s6};
  color: ${colorFg.neutral.default};
  /* typography/lead2 토큰이 없어 기본 타이포그래피 토큰으로 조합합니다. */
  ${typography.body1}
  font-size: 18px;
  line-height: 30px;
  ${media.mobile} {
    margin-top: ${spacing.s4};
    ${typography.body2}
  }
`;
