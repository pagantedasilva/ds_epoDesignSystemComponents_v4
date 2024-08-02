import React, { useCallback, useState } from 'react';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { H3 } from '../../Typography';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { History, RejectAllocation, ValidateAllocation, ProposeAllocation } from '../index';
import { SortOrder } from '../types';
import historyEvents from '../MockData/historyData.json';

import TaskKeys from './../MockData/ActionStatusLabels';

import DivisionAllocation from '../PreviousActions/Components/DivisionAllocation';
import ConfirmClass from '../PreviousActions/Components/ConfirmClass';
import RemoveClassConfirmation from '../PreviousActions/Components/RemoveClassConfirmation';
import Transfer from '../PreviousActions/Components/Transfer';
import ChangeLeadClass from '../PreviousActions/Components/ChangeLeadClass';
import { useStyletron } from '../../../Themes';

export default {
  title: 'EPO/History-v2',
  component: History,
  args: {
    story: 'prod',
  },
  parameters: {
    epo: 'drupal-playground',
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
          <ArgsTable story={PRIMARY_STORY} />
        </div>
      ),
    },
  },
};

const customActionComponents = {
  ALLOCATE: <DivisionAllocation />,
  PROPOSE: <ProposeAllocation />,
  VALIDATE: <ValidateAllocation />,
  REJECT: <RejectAllocation />,
  CONFIRM_LEAD_CLASS: <ConfirmClass />,
  REMOVE_LEAD_CLASS_CONFIRMATION: <RemoveClassConfirmation />,
  TRANSFER: <Transfer />,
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
