import * as React from 'react';
import TimelineHeader from './TimelineHeader';
import TimelineContainer from './TimelineContainer';
import TimelineWrapper from './TimelineWrapper';
import TimelineItem from './TimelineItem';
import TimelineActions from './TimelineActions';
import { TimelineProps, TimelineMode } from './types';
import { Badge } from '../../Components/Badge';
import { H3 } from '../Typography';

export default function Timeline(props: TimelineProps) {
  const {
    isHistory,
    events,
    accessTime,
    onSortOrder,
    sortOrderDirection,
    onDisplayMode,
    displayMode,
    expanded,
    onToggle,
  } = props;
  const viewed = new Date(accessTime);

  return (
    <TimelineContainer expanded={expanded ? 1 : 0}>
      <TimelineHeader>
        <H3 id="timeline-label" className="label">
          Previous actions
        </H3>
        {events && <Badge className="mt-auto mb-auto ml-s">{events.length}</Badge>}
        <TimelineActions
          onChange={(mode: TimelineMode) => onDisplayMode(mode)}
          mode={displayMode}
          onSortOrder={onSortOrder}
          sortOrderDirection={sortOrderDirection}
          onToggle={onToggle}
          isTimelineExpanded={expanded}
        />
      </TimelineHeader>
      <TimelineWrapper mode={displayMode}>
        {events.map(item => (
          <TimelineItem
            {...item}
            key={item.id}
            mode={displayMode}
            sort={sortOrderDirection}
            status={item.isCurrentUser ? 'secondary' : 'outline'}
            viewed={viewed}
          />
        ))}
      </TimelineWrapper>
    </TimelineContainer>
  );
}
