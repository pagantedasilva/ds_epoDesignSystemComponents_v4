import React from 'react';
import styled from '../../../styles/styled-components';

import ChangeLeadClass from './Components/ChangeLeadClass';
import ConfirmClass from './Components/ConfirmClass';
import DivisionAllocation from './Components/DivisionAllocation';
import RemoveClassConfirmation from './Components/RemoveClassConfirmation';
import StatusItem from './Components/StatusItem';
import Transfer from './Components/Transfer';
import TransferProposeClass from './Components/TransferProposeClass';

const PreviousAction = ({
  action,
  taskKey,
  grid,
  dissenting
}: {
  action?: string | null | undefined;
  taskKey?: string | null | undefined;
  dissenting?: boolean;
  grid?: boolean;
}) => {

  return action ? (
    <PreviousActionWrapper isGrid={grid}>
      {
        {
          'ALLOCATE': <DivisionAllocation grid={grid} />,
          'CONFIRM_LEAD_CLASS': <ConfirmClass />,
          'REVERT_LEAD_CLASS': <RemoveClassConfirmation />,
          'REASSIGN_LEAD_CLASS': <TransferProposeClass grid={grid} />,
          'TRANSFER_MANAGER': <Transfer />,
          'TRANSFER_LEAD_CLASS': <ChangeLeadClass />,
          'CLAIM': <StatusItem dissenting={dissenting} action={action} taskKey={taskKey} />,
          'UNCLAIM':<StatusItem dissenting={dissenting} action={action} taskKey={taskKey} />,
          'SEND': <StatusItem dissenting={dissenting} action={action} taskKey={taskKey} />,
          'HOLD': <StatusItem dissenting={dissenting} action={action} taskKey={taskKey} />,
          'BACK': <StatusItem dissenting={dissenting} action={action} taskKey={taskKey} />,
          'DEFAULT': <></>
        }[action || 'DEFAULT']
      }
    </PreviousActionWrapper>
  ) : null;
};

export const PreviousActionWrapper = styled.div<{
  isGrid?: boolean;
}>`
  display: flex;
`;

export default PreviousAction;
