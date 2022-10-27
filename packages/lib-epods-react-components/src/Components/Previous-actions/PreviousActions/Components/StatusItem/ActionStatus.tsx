import React from 'react';
import styled from '../../styles/styled-components';

import { MIcon } from '../../../../../Components/Icon';
import TaskKeys from '../../../ActionStatusLabels';

const ActionStatus = ({
  action,
  taskKey,
}: {
  action?: string | null | undefined;
  taskKey?: string | null | undefined;
}) => {
  const info =
    action && taskKey && TaskKeys[taskKey] && TaskKeys[taskKey][action]
      ? TaskKeys[taskKey][action]
      : null;

  return info && info.label ? (
    <ActionStatusWrapper>
      <span>{info.label}</span>
      <MIcon icon={info.icon} color={info.color} size="medium" />
    </ActionStatusWrapper>
  ) : null;
};

export const ActionStatusWrapper = styled.div`
  display: flex;
  align-items: center;
  span {
    font-size: ${props => props.theme.epo.fontSize.medium};
    font-weight: 600;
    margin-right: ${props => props.theme.epo.spacing.small};
  }
`;

export default ActionStatus;
