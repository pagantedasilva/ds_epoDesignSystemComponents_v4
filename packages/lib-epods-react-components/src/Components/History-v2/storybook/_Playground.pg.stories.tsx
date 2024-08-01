import React, { useCallback, useState } from 'react';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { H3 } from '../../Typography';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs';
import {
  History,
  RejectAllocation,
  ValidateAllocation,
  ProposeAllocation,
} from '../../../../../lib-epods-product-patterns/src/Components/History-v2/index';
import { SortOrder } from '../../../../../lib-epods-product-patterns/src/Components/History-v2/types';
import historyEvents from '../../../../../lib-epods-product-patterns/src/Components/History-v2/MockData/historyData.json';

import TaskKeys from '../../../../../lib-epods-product-patterns/src/Components/History-v2/MockData/ActionStatusLabels';

import DivisionAllocation from '../../../../../lib-epods-product-patterns/src/Components/History-v2/PreviousActions/Components/DivisionAllocation';
import ConfirmClass from '../../../../../lib-epods-product-patterns/src/Components/History-v2/PreviousActions/Components/ConfirmClass';
import RemoveClassConfirmation from '../../../../../lib-epods-product-patterns/src/Components/History-v2/PreviousActions/Components/RemoveClassConfirmation';
import TransferProposeClass from '../../../../../lib-epods-product-patterns/src/Components/History-v2/PreviousActions/Components/TransferProposeClass';
import Transfer from '../../../../../lib-epods-product-patterns/src/Components/History-v2/PreviousActions/Components/Transfer';
import ChangeLeadClass from '../../../../../lib-epods-product-patterns/src/Components/History-v2/PreviousActions/Components/ChangeLeadClass';
import { useStyletron } from '../../../Themes';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';

export default {
  title: 'Product patterns/PWB/History-v2',
  component: History,
  args: {
    story: 'prod',
  },
  parameters: {
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, [], {}, {}),
  },
};

const customActionComponents = {
  ALLOCATE: <DivisionAllocation />,
  PROPOSE: <ProposeAllocation />,
  VALIDATE: <ValidateAllocation />,
  REJECT: <RejectAllocation />,
  CONFIRM_LEAD_CLASS: <ConfirmClass />,
  REMOVE_LEAD_CLASS_CONFIRMATION: <RemoveClassConfirmation />,
  TRANSFER: <TransferProposeClass />,
  TRANSFER_MANAGER: <Transfer />,
  REASSIGN_LEAD_CLASS: <ChangeLeadClass />,
};

export const PlaygroundLite = () => {
  const [sortOrderDirection, setCurrentSortOrder] = useState('asc' as SortOrder);
  const [expanded, setExpanded] = useState(false);
  const [css]: any = useStyletron();

  const accessTime: number = Date.now();

  const onSortOrder = useCallback((sortOrder: SortOrder) => {
    setCurrentSortOrder(sortOrder);
  }, []);

  const onToggleHistory = useCallback(() => {
    setExpanded(!expanded);
  }, [expanded]);

  return (
    <div className={css({ border: '1px solid var(--epods--color-border-light)' })}>
      {!expanded && (
        <div
          className={css({
            height: '250px',
            display: 'flex',
            justifyContent: 'center',
            border: '1px solid var(--epods--color-border-light)',
          })}
        >
          <H3 className={css({ marginBottom: 'auto', marginTop: 'auto' })}>This is a Form</H3>
        </div>
      )}
      <History
        history={historyEvents}
        accessTime={accessTime}
        sortOrderDirection={sortOrderDirection}
        expanded={expanded}
        onSortOrder={onSortOrder}
        onToggle={onToggleHistory}
        actionStatusDetails={TaskKeys}
        customActionComponents={customActionComponents}
        numberOfLinesForComment={3}
      />
    </div>
  );
};
