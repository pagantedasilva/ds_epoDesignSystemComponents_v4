import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { H3 } from '../../Typography';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import TaskKeys from '../../../../../lib-epods-product-patterns/src/Components/History-v3/MockData/ActionStatusLabels';
import { SortOrder } from '../../../../../lib-epods-product-patterns/src/Components/History-v3/types';
import { useStyletron } from '../../../Themes';
import { MIcon } from '../../../Components/Icon';
import { H4 } from '../../Typography/index';
import { History } from '../../../../../lib-epods-product-patterns/src/Components/History-v3/index';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { examplesJson, infoDescription } from './config/DocsConfig';

export default {
  title: 'Product patterns/PWB/History-v3/Variants',
  component: History,
  argTypes: {},
  args: {
    story: 'prod',
  },
  parameters: {
    epo: 'drupal-playground',
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, {}),
    design: {
      type: 'figma',
      url: '',
    },
  },
};

const CustomComponent = () => (
  <div>
    <div className="d-flex mb-s mr-xs">
      <b className="ml-xs">Placeholder for custom component</b>
    </div>
  </div>
);
const AutomationComponent = ({ text }: { text?: string }) => {
  return (
    <div>
      <div className="d-flex mt-xs m-10">
        <MIcon
          icon="info_outline"
          size="var(--epods--icon-medium-2)"
          style={{
            color: 'var(--epods--color-bg-avatar)',
            marginRight: 'var(--epods--space-inset-xs2)',
            marginTop: '1px',
          }}
        />
        <H4 className="mt-xxs">{text}</H4>
      </div>
    </div>
  );
};

const customActionComponents = {
  CUSTOM: <CustomComponent />,
};

const customRoleComponents = {
  AUTOMATION: <AutomationComponent />,
};

const testEvents = [
  {
    phase: 'All Phases',
    totalCount: 2,
    pastActions: [
      {
        id: '661943ec1da8b01c9f338ac91',
        processName: 'Search',
        phase: 'S',
        entryDate: '1713170582170',
        entryList: [
          {
            id: '83ef9b86-954e-4dd6-bb6e-dd010ff65f13',
            type: 'comment',
            author: {
              id: 'SB95294',
              firstName: 'Stavroula',
              lastName: 'Boutsidi',
              role: 'MANAGER',
            },
            creationTime: '2024-05-22T12:47:22.913+00:00',
            comment: 'Here is a new!',
            dissenting: null,
            isGeneratedBySystem: null,
            action: 'CUSTOM',
            taskKey: 'default',
            roleAllocationKey: 'AUTOMATION',
            roleAllocationData: {
              text: 'Automatic Allocation (Placeholder)',
            },
          },
          {
            id: '83ef9b86-954e-4dd6-bb6e-dd010ff65f3',
            type: 'comment',
            author: {
              id: 'SB95294',
              firstName: 'Stavroula',
              lastName: 'Boutsidi',
              role: 'MANAGER',
            },
            creationTime: '2025-05-29T12:47:22.913+00:00',
            comment: 'Here is a new!',
            dissenting: null,
            isGeneratedBySystem: null,
            action: 'CUSTOM',
            taskKey: 'default',
            actionData: {
              firstExaminer: {
                userId: 'id',
                firstName: 'Test',
                lastName: 'User',
              },
              secondExaminer: {
                userId: 'id',
                firstName: 'Jan',
                lastName: 'Cremer',
              },
              chairperson: {
                userId: 'id',
                firstName: 'Jan',
                lastName: 'Cremer',
              },
            },
          },
        ],
      },
    ],
  },
];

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

export const HistoryCustomAllocationComponent = () => {
  const [events] = useState(testEvents);
  const [sortOrderDirection, setCurrentSortOrder] = useState<SortOrder>('asc');
  const [expanded, setExpanded] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [css] = useStyletron();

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
        customRoleComponents={customRoleComponents}
      />
    </div>
  );
};
