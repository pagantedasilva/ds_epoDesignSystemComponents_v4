import React, { useCallback, useMemo, useState } from 'react';
import { H1, H3 } from '../../Typography';
import { History } from '../../../../../lib-epods-product-patterns/src/Components/History-v3/index';
import historyEvents from '../../../../../lib-epods-product-patterns/src/Components/History-v3/MockData/historyData.json';
import TaskKeys from '../../../../../lib-epods-product-patterns/src/Components/History-v3/MockData/ActionStatusLabels';
import { examplesJson, infoDescription } from './config/DocsConfig';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';

import {
  HistoryEvents,
  HistoryAction,
  SortOrder,
} from '../../../../../lib-epods-product-patterns/lib/Components/History-v3/types';

export default {
  title: 'Product patterns/PWB/History-v3/Variants',
  id: 'epo-history-v3-variants--empty-state',
  component: History,
  parameters: {
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, {}),
  },
};

const sortByEntryDate = (actions: HistoryAction[], sortOrderDirection: SortOrder) =>
  [...actions].sort((a, b) => {
    const dateA = typeof a.entryDate === 'number' ? a.entryDate : new Date(a.entryDate).getTime();
    const dateB = typeof b.entryDate === 'number' ? b.entryDate : new Date(b.entryDate).getTime();

    return sortOrderDirection === 'asc' ? dateA - dateB : dateB - dateA;
  });

const getSortedActions = (events: HistoryEvents[], sortOrderDirection: SortOrder) =>
  events.map(({ pastActions, ...rest }) => ({
    ...rest,
    pastActions: sortByEntryDate(pastActions, sortOrderDirection),
  }));

export const HistoryEmptyState = () => {
  const [events, setEvents] = useState<HistoryEvents[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [initialEvents] = useState(historyEvents);

  const [sortOrderDirection, setSortOrderDirection] = useState('asc' as SortOrder);
  const [expanded, setExpanded] = useState(false);

  const accessTime: number = Date.now();
  const sortedEvents = useMemo(() => getSortedActions(events, sortOrderDirection), [events, sortOrderDirection]);
  const sortedEventsEmpty: HistoryEvents[] = [];

  setTimeout(() => setIsLoading(false), 3000);
  setTimeout(() => setEvents(historyEvents), 3000);

  const onSortOrder = useCallback((sortOrder: SortOrder) => {
    setSortOrderDirection(sortOrder);
  }, []);

  const onToggleHistory = useCallback(() => {
    setExpanded(!expanded);
  }, [expanded]);

  return (
    <div>
      {!expanded && (
        <div className="d-flex justify-content-center" style={{ height: '150px' }}>
          <div className="d-flex flex-column align-items-center justify-content-end">
            <H1> History component: </H1>
          </div>
        </div>
      )}
      <br />
      <H3>Empty state: </H3>
      <History
        historyEvents={sortedEventsEmpty}
        accessTime={accessTime}
        sortOrderDirection={sortOrderDirection}
        expanded={expanded}
        onSortOrder={onSortOrder}
        onToggle={onToggleHistory}
        actionStatusDetails={TaskKeys}
        isLoading={isLoading}
      />
      <br />
      <br />
      <H3>Component with async data (with no initial data): </H3>
      <History
        historyEvents={sortedEvents}
        accessTime={accessTime}
        sortOrderDirection={sortOrderDirection}
        expanded={expanded}
        onSortOrder={onSortOrder}
        onToggle={onToggleHistory}
        actionStatusDetails={TaskKeys}
        isLoading={isLoading}
      />
      <br />
      <br />
      <H3>Component with initial data - spinner in expanded panel to avoid layout jumps: </H3>
      <History
        historyEvents={initialEvents}
        accessTime={accessTime}
        sortOrderDirection={sortOrderDirection}
        expanded={expanded}
        onSortOrder={onSortOrder}
        onToggle={onToggleHistory}
        actionStatusDetails={TaskKeys}
        isLoading={isLoading}
      />
    </div>
  );
};
