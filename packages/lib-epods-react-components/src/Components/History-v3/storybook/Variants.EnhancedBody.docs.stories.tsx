import React, { useCallback, useEffect, useMemo, useState } from 'react';

import {
  ChangeLeadClass,
  ConfirmClass,
  DivisionAllocation,
  History,
  ProposeAllocation,
  RejectAllocation,
  RemoveClassConfirmation,
  Transfer,
  ValidateAllocation,
} from '../../../../../lib-epods-product-patterns/src/Components/History-v3/';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { examplesJson, infoDescription } from './config/DocsConfig';

import { Button } from '../../Button';
import { Link } from '../../Link';
import { useStyletron } from '../../../Themes';
import { Panel } from '@epo/epods-react-components/lib/Components/Panel';
import { PlaceholderComponent } from '../../../Utilities/utils/Storybook/Customs';
import { PanelFooter } from '../../Panel';
import { H5, H3 } from '../../Typography';
import TaskKeys from '../../../../../lib-epods-product-patterns/src/Components/History-v3/MockData/ActionStatusLabels';
import { SortOrder } from '../../../../../lib-epods-product-patterns/src/Components/History-v3/types';
import historyEvents from '../../../../../lib-epods-product-patterns/src/Components/History-v3/MockData/historyData.json';
import { MIcon } from '../../Icon';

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

const ChangeRequest = (props: any) => {
  const [status, setStatus] = React.useState(false);
  const handleClick = (e: Event & KeyboardEvent) => {
    const code = e.key || e.keyCode;

    if (e.type === 'keydown' && (code === ' ' || code === 'Enter')) {
      setStatus(!status);
    } else if (e.type === 'click') {
      setStatus(!status);
    }
  };

  return (
    <div>
      <div className="d-flex mt-xs">
        <MIcon icon="pdf_doc" style={{ marginLeft: '-1px', height: '24px', width: '24px' }} />
        <Link href={props.requestedDocumentUrl} className="ml-xs">
          Official request document
        </Link>
      </div>
      <H5 className="mb-0">Change requested</H5>
      <span>Change</span>
      <Panel
        title="View original change requested"
        expanded={status}
        onClick={(e: any) => handleClick(e)}
        onKeyDown={(e: any) => handleClick(e)}
      >
        <PlaceholderComponent className="mt-0 mb-0" />
        <PanelFooter>
          <Link as="button" onClick={() => null}>
            Link as button
          </Link>
          <div>
            <Button theme="secondary" className="mr-s" disabled>
              Button
            </Button>
            <Button onClick={(e: any) => handleClick(e)}>Close</Button>
          </div>
        </PanelFooter>
      </Panel>
    </div>
  );
};

export const EnhancedBodyHistory = () => {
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
        enhancedHistoryBody={<ChangeRequest />}
      />
    </div>
  );
};
