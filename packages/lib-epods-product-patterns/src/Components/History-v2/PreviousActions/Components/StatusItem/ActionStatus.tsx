import React from 'react';

import { styled, StyletronComponent } from 'styletron-react';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';

const ActionStatus = ({
  action,
  taskKey,
  actionStatusDetails,
  className,
}: {
  action?: string | null | undefined;
  taskKey?: string | null | undefined;
  actionStatusDetails: any;
  className: string;
}) => {
  // TODO: Review typing
  const info: any =
    action && taskKey && actionStatusDetails && actionStatusDetails[taskKey] && actionStatusDetails[taskKey][action]
      ? actionStatusDetails[taskKey][action]
      : null;

  return info && info.label ? (
    <ActionStatusWrapper className={className}>
      <span className={info.icon && 'mr-xs'} style={{ fontWeight: 600 }}>
        {info.label}
      </span>
      <MIcon icon={info.icon} color={info.color} size="medium" />
    </ActionStatusWrapper>
  ) : null;
};

const ActionStatusWrapper: StyletronComponent<any, any> = styled('div', {
  display: 'flex',
  alignItems: 'center',
  span: {
    fontSize: '12px',
    fontWeight: '600',
    marginRight: '4px',
  },
});

export default ActionStatus;
