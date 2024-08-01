import React from 'react';
import { styled, StyletronComponent } from 'styletron-react';

import ActionStatus from './ActionStatus';
import ThumbsUpDown from './ThumbsUpDown';

const StatusItem = ({
  action,
  taskKey,
  dissenting,
  actionStatusDetails,
}: {
  action?: string | null | undefined;
  taskKey?: string | null | undefined;
  dissenting?: boolean | null;
  actionStatusDetails: any;
}) => {
  return (
    <StatusWrapper>
      <ActionStatus
        className={typeof dissenting === 'boolean' ? 'mr-xs' : ''}
        action={action}
        taskKey={taskKey}
        actionStatusDetails={actionStatusDetails}
      />
      {typeof dissenting === 'boolean' && <ThumbsUpDown data-qa="history-dissenting" isUp={!dissenting} />}
    </StatusWrapper>
  );
};

const StatusWrapper: StyletronComponent<any, any> = styled('div', {
  display: 'flex',
  alignItems: 'center',
});

export default StatusItem;
