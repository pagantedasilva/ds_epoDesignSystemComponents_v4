import { ArgsTable, PRIMARY_STORY, Primary } from '@storybook/addon-docs';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { H3 } from '../../Typography';
import historyEvents from '../../../../../lib-epods-product-patterns/src/Components/History-v3/MockData/historyData.json';
import {
  History,
  ProposeAllocation,
  RejectAllocation,
  ValidateAllocation,
} from '../../../../../lib-epods-product-patterns/src/Components/History-v3/index';
import { SortOrder } from '../../../../../lib-epods-product-patterns/src/Components/History-v3/types';

import TaskKeys from '../../../../../lib-epods-product-patterns/src/Components/History-v3/MockData/ActionStatusLabels';

import { useStyletron } from '../../../Themes';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import ChangeLeadClass from '../../../../../lib-epods-product-patterns/src/Components/History-v3/PreviousActions/Components/ChangeLeadClass';
import ConfirmClass from '../../../../../lib-epods-product-patterns/src/Components/History-v3/PreviousActions/Components/ConfirmClass';
import DivisionAllocation from '../../../../../lib-epods-product-patterns/src/Components/History-v3/PreviousActions/Components/DivisionAllocation';
import RemoveClassConfirmation from '../../../../../lib-epods-product-patterns/src/Components/History-v3/PreviousActions/Components/RemoveClassConfirmation';
import Transfer from '../../../../../lib-epods-product-patterns/src/Components/History-v3/PreviousActions/Components/Transfer';

export default {
  title: 'Product patterns/PWB/History-v3',
  component: History,
  args: {
    story: 'prod',
  },
  parameters: {
    epo: 'drupal-playground',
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
  TRANSFER: <Transfer />,
  TRANSFER_MANAGER: <Transfer />,
  REASSIGN_LEAD_CLASS: <ChangeLeadClass />,
};

const sortByEntryDate = (actions, sortOrderDirection) =>
  [...actions].sort((a, b) => {
    const dateA = isNaN(a.entryDate) ? new Date(a.entryDate).getTime() : parseInt(a.entryDate);
    const dateB = isNaN(b.entryDate) ? new Date(b.entryDate).getTime() : parseInt(b.entryDate);

    return sortOrderDirection === 'asc' ? dateA - dateB : dateB - dateA;
  });

const getSortedActions = (events, sortOrderDirection) =>
  events.map(({ pastActions, ...rest }) => ({
    ...rest,
    pastActions: sortByEntryDate(pastActions, sortOrderDirection),
  }));

export const PlaygroundLite = () => {
  const [events] = useState(historyEvents);
  const [sortOrderDirection, setCurrentSortOrder] = useState('asc' as SortOrder);
  const [expanded, setExpanded] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [css]: any = useStyletron();

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);

      // Simulate a network request with setTimeout
      setTimeout(() => {
        setIsLoading(false);
      }, 5000);
    };

    fetchData();
  }, []);

  const accessTime: number = Date.now();
  const sortedEvents = useMemo(() => getSortedActions(events, sortOrderDirection), [events, sortOrderDirection]);

  const onSortOrder = useCallback((sortOrder) => {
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
        historyEvents={sortedEvents}
        accessTime={accessTime}
        sortOrderDirection={sortOrderDirection}
        expanded={expanded}
        onSortOrder={onSortOrder}
        onToggle={onToggleHistory}
        actionStatusDetails={TaskKeys}
        customActionComponents={customActionComponents}
        isLoading={isLoading}
      />
    </div>
  );
};
