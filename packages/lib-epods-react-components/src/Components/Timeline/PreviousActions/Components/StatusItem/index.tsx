import React from 'react';
import { styled, StyletronComponent } from 'styletron-react';

import ActionStatus from './ActionStatus';
import ThumbsUpDown from './ThumbsUpDown';

const StatusItem = ({
    action,
    taskKey,
    dissenting,
    grid,
  }: {
    action?: string | null | undefined;
    taskKey?: string | null | undefined;
    dissenting?: boolean;
    grid?: boolean;
  }) => {
  return (
    <StatusWrapper>
        <ActionStatus action={action} taskKey={taskKey} />
        {typeof dissenting === 'boolean' && (
          <ThumbsUpDown data-qa="timeline-dissenting" isUp={!dissenting} />
        )}
    </StatusWrapper>
    );
};

const StatusWrapper: StyletronComponent<any> = styled('div', {
  display: 'flex',
  alignItems: 'center'
});

export default StatusItem;
