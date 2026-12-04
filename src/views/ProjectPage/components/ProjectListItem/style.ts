import styled from '@emotion/styled';
import { colorBg, colorFg, colorStroke, typography } from '@sopt-mds/design-tokens';
import Link from 'next/link';

export const Item = styled(Link)`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 20px 0;
  border-bottom: 1px solid ${colorStroke.neutral.subtle};
`;

export const Logo = styled.img`
  flex-shrink: 0;
  width: 48px;
  height: 48px;
  border: 1px solid ${colorStroke.neutral.subtle};
  border-radius: 12px;
  background-color: ${colorBg.neutral.subtle};
  object-fit: cover;
`;

export const Info = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
`;

export const Details = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const TitleRow = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;
`;

export const Name = styled.p`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  color: ${colorFg.neutral.bold};
  ${typography.title5}
`;

export const Platforms = styled.p`
  flex-shrink: 0;
  color: ${colorFg.neutral.subtle};
  ${typography.body3}
`;

export const Summary = styled.p`
  display: -webkit-box;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow-wrap: anywhere;
  color: ${colorFg.neutral.subtle};
  ${typography.body2}
`;

export const StatusList = styled.div`
  display: flex;
  gap: 8px;
`;

export const Status = styled.span`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 4px 8px;
  border-radius: 8px;
  background-color: ${colorBg.neutral.subtle};
  color: ${colorFg.neutral.bold};
  ${typography.label4}
  white-space: nowrap;
`;

export const StatusDot = styled.span<{ color: string }>`
  width: 4px;
  height: 4px;
  border-radius: 1px;
  background-color: ${({ color }) => color};
`;
