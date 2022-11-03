import * as React from 'react';
import TimelineHeader from './TimelineHeader';
import TimelineContainer from './TimelineContainer';
import TimelineWrapper from './TimelineWrapper';
import TimelineItem from './TimelineItem';
import TimelineActions from './TimelineActions';
import { TimelineProps, TimelineMode } from './types';
import { Badge } from '../../Components/Badge';
import { H3 } from '../Typography';
import { ArrowDirection, FocusManager } from '../../Lib/FocusManager';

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
        <H3 id="timeline-label" style={{ marginBottom: 'auto', marginTop: 'auto'}}>
          Previous actions
        </H3>
        {events && <Badge className="mt-auto mb-auto ml-s mr-m">{events.length}</Badge>}
        <TimelineActions
          onChange={(mode: TimelineMode) => onDisplayMode(mode)}
          mode={displayMode}
          onSortOrder={onSortOrder}
          sortOrderDirection={sortOrderDirection}
          onToggle={onToggle}
          isTimelineExpanded={expanded}
        />
      </TimelineHeader>
      <FocusManager direction={displayMode === 'list' ? ArrowDirection.UpDown :  ArrowDirection.LeftRight}>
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
      </FocusManager>
    </TimelineContainer>
  );
}
