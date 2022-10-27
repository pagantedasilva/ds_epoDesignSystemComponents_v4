import styled from '../../styles/styled-components';

export const TimelineItemWrapper = styled.div<{
  showBlue?: boolean;
}>`
  border: 1px solid var(--epods--color-border-light);
  border-radius: 4px;
  padding-top: 8px;
  padding-bottom: 8px;
  padding-left: 12px;
  padding-right: 12px;
  margin-bottom: 8px;
  display: flex;
  flex-direction: column;
  line-height: var(--epods--line-height-p) !important;
  font-size: var(--epods--font-size-p) !important;
  background-color: white;
  border-color: var(--epods--color-border-light);
  overflow-x: auto;
`;

export const TimelineItemGridWrapper = styled.div`
  display: flex;
  flex-direction: column;
  margin-top: -20px;
`;

export const TopContainer = styled.div`
  display: flex;
  justify-content: space-between;
`;

export const BottomContainer = styled.div<{ isGridItem?: boolean }>`
  display: flex;
  justify-content: space-between;
  margin-top: auto;
  ${props =>
    props.isGridItem &&
    `
    align-items: center;
    padding-top: ${props.theme.epo.spacing.medium};
    border-top: 1px solid ${props.theme.epo.colors.barsBg}};
  `}
`;

export const TopLeft = styled.div`
  display: flex;
  min-width: 30px;
  .text-bold {
    font-weight: 600;
  }
`;

export const TopRight = styled.div`
display: flex;
justify-content: flex-end;
`;

export const BottomRight = styled.div`
  display: flex;
  justify-content: flex-end;
`;

export const Comment = styled.span<{ ellipsis?: boolean; gridItem?: boolean }>`
  white-space: pre-line;
  font-size: ${props => props.theme.epo.fontSize.medium};
  ${props =>
    props.ellipsis &&
    `
    overflow-x: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  `}
  ${props =>
    !props.ellipsis && props.gridItem && `margin-bottom: 14px;`}
`;

export const EventDate = styled.span`
  font-size: ${props => props.theme.epo.fontSize.medium};
`;

export const Name = styled.span`
  font-weight: 600;
  font-size: ${props => props.theme.epo.fontSize.medium};
  margin-top: auto;
  margin-bottom: auto;
`;

export const NoComments = styled.div`
  display: flex;
  flex: 1;
  justify-content: center;
  font-style: italic;
  color: ${props => props.theme.epo.colors.grey[600]};
  margin-bottom: 14px;
`;

export const BlueDot = styled.div<{
  showBlue?: boolean;
}>`
  height: 8px;
  width: 8px;
  border-radius: 100%;
  background: var(--epods--color-blue-a-700);
  position: absolute;
  left: 21px;
`;
