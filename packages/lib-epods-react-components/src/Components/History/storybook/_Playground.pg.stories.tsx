import React, { useCallback, useState } from 'react';
import { PlaceholderComponent, playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { RoleIndicator } from '../../Role-indicator';
import { Panel, PanelFooter } from '../../Panel';
import { Button } from '../../Button';
import { Link } from '../../Link';
import { H3, H5 } from '../../Typography';
import { PdfDoc } from '../../../Icons/PdfDoc';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { argTypes } from './config/argTypes';
import { History } from '../index';
import { SortOrder, HistoryMode, HistoryEvent } from '../types';
import * as orderEvents from '../MockData/historyData.json';

import TaskKeys from './../MockData/ActionStatusLabels';

import DivisionAllocation from '../PreviousActions/Components/DivisionAllocation';
import ConfirmClass from '../PreviousActions/Components/ConfirmClass';
import RemoveClassConfirmation from '../PreviousActions/Components/RemoveClassConfirmation';
import TransferProposeClass from '../PreviousActions/Components/TransferProposeClass';
import Transfer from '../PreviousActions/Components/Transfer';
import ChangeLeadClass from '../PreviousActions/Components/ChangeLeadClass';
import { useStyletron } from '../../../Themes';

export default {
  title: 'EPO/History',
  component: RoleIndicator,
  argTypes: argTypes,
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

const makeSelectEvents = orderEvents.entries.map(
  ({ id, author, comment, type, dissenting, action, taskKey, actionData, extraData }) => ({
    id,
    role: 'NA', // Use placeholder until available.
    date: new Date(),
    type,
    icon: type,
    latest: true,
    name: `${author?.firstName || ''} ${author?.lastName || ''}`,
    isCurrentUser: false,
    note: comment,
    dissenting,
    action: action === 'TRANSFER' && actionData && !actionData.leadClass ? 'TRANSFER_MANAGER' : action,
    taskKey,
    viewed: new Date(),
    actionData: {
      ...actionData,
      currentUserId: 'MF1234',
    },
    enhancedHistoryBodyProps: extraData,
  })
) as HistoryEvent[];

const customActionComponents = {
  ALLOCATE: <DivisionAllocation />,
  CONFIRM_LEAD_CLASS: <ConfirmClass />,
  REMOVE_LEAD_CLASS_CONFIRMATION: <RemoveClassConfirmation />,
  TRANSFER: <TransferProposeClass />,
  TRANSFER_MANAGER: <Transfer />,
  REASSIGN_LEAD_CLASS: <ChangeLeadClass />,
};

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
        <PdfDoc style={{ marginLeft: '-1px', height: '24px', width: '24px' }} />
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

export const DG5History = () => {
  const [sortOrderDirection, setCurrentSortOrder] = useState('asc' as SortOrder);
  const [expanded, setExpanded] = useState(false);
  const [css]: any = useStyletron();

  const accessTime: number = Date.now();
  const events: HistoryEvent[] = [...makeSelectEvents].reverse();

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
        events={events}
        accessTime={accessTime}
        sortOrderDirection={sortOrderDirection}
        expanded={expanded}
        onSortOrder={onSortOrder}
        onToggle={onToggleHistory}
        actionStatusDetails={TaskKeys}
        customActionComponents={customActionComponents}
        hideMultipleViews
        enhancedHistoryBody={<ChangeRequest />}
      />
    </div>
  );
};

export const PlaygroundLite = () => {
  const [sortOrderDirection, setCurrentSortOrder] = useState('asc' as SortOrder);
  const [displayMode, setDisplayMode] = useState('list' as HistoryMode);
  const [expanded, setExpanded] = useState(false);
  const [css]: any = useStyletron();

  const accessTime: number = Date.now();
  const events: HistoryEvent[] = [...makeSelectEvents].reverse();

  const onSortOrder = useCallback((sortOrder: SortOrder) => {
    setCurrentSortOrder(sortOrder);
  }, []);

  const onDisplayMode = useCallback((mode: HistoryMode) => {
    setDisplayMode(mode);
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
        events={events}
        accessTime={accessTime}
        sortOrderDirection={sortOrderDirection}
        displayMode={displayMode}
        expanded={expanded}
        onSortOrder={onSortOrder}
        onDisplayMode={onDisplayMode}
        onToggle={onToggleHistory}
        actionStatusDetails={TaskKeys}
        customActionComponents={customActionComponents}
      />
    </div>
  );
};
