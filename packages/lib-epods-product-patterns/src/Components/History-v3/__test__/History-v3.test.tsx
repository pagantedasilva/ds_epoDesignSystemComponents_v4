import React from 'react';
import { render, screen, cleanup, fireEvent } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import {
  ChangeLeadClass,
  ConfirmClass,
  DivisionAllocation,
  History,
  RemoveClassConfirmation,
  Transfer,
} from '../index';
import TaskKeys from '../MockData/ActionStatusLabels';
import historyEvents from '../MockData/historyData.json';

import meta from '../../../meta-data.json';

describe.skip('History with no Previous activities', () => {
  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  const onToggleHistory = jest.fn();
  const onSortOrder = jest.fn();

  const HistoryNoEvent = wrappedWithTheme(
    <History
      accessTime={Date.now()}
      historyEvents={[
        {
          phase: null,
          currentAction: null,
          pastActions: [],
          totalCount: 0,
        },
      ]}
      sortOrderDirection="asc"
      expanded={false}
      onSortOrder={onSortOrder}
      onToggle={onToggleHistory}
      isLoading={false}
    />
  );

  test('should render with base elements', () => {
    const { container } = render(<HistoryNoEvent />);
    expect(screen.getByText('Previous activities', { selector: 'h4' })).toBeInTheDocument();
    const events = container.querySelectorAll('div[tabindex="0"]');
    expect(container.querySelector(`span[data-epo="epo-badge-${meta.version}"]`)).toHaveTextContent(
      events.length.toString()
    );
    expect(screen.queryByText('Sort Ascending', { selector: 'button' })).not.toBeInTheDocument();
    expect(screen.queryByText('Sort Descending', { selector: 'button' })).not.toBeInTheDocument();
    expect(screen.queryByText('Toggle Previous activities', { selector: 'button' })).not.toBeInTheDocument();
    expect(container.querySelector('h4[data-qa="history-label"]')).not.toBeInTheDocument();
    expect(container.querySelector('span[data-qa="history-date"]')).not.toBeInTheDocument();
  });
});

describe.skip('History with sort descending', () => {
  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  const onToggleHistory = jest.fn(() => console.log('onToggleHistory'));
  const onSortOrder = jest.fn();

  const customActionComponents = {
    ALLOCATE: <DivisionAllocation />,
    CONFIRM_LEAD_CLASS: <ConfirmClass />,
    REMOVE_LEAD_CLASS_CONFIRMATION: <RemoveClassConfirmation />,
    TRANSFER: <Transfer />,
    TRANSFER_MANAGER: <Transfer />,
    REASSIGN_LEAD_CLASS: <ChangeLeadClass />,
  };

  const HistoryWithEvents = wrappedWithTheme(
    <History
      accessTime={Date.now()}
      historyEvents={historyEvents}
      sortOrderDirection="desc"
      expanded={false}
      onSortOrder={onSortOrder}
      onToggle={onToggleHistory}
      actionStatusDetails={TaskKeys}
      customActionComponents={customActionComponents}
      isLoading={false}
    />
  );

  // Test is failling because of several DS components that are used in the implementation of the component(e.g. Panel)
  xtest('has no a11y errors', async () => {
    const { container } = render(<HistoryWithEvents />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('should render with base elements', () => {
    const { container } = render(<HistoryWithEvents />);
    expect(screen.getByText('Previous activities', { selector: 'h4' })).toBeInTheDocument();
    expect(container.querySelector(`span[data-epo="epo-badge-${meta.version}"]`)).toBeInTheDocument();

    expect(container.querySelector('h4[data-qa="history-label"]')).toBeInTheDocument();
    expect(container.querySelector('span[data-qa="history-date"]')).toBeInTheDocument();

    expect(screen.getByLabelText('Sort Ascending', { selector: 'button' })).toBeInTheDocument();
    expect(container.querySelector('button[aria-label="Sort Ascending"] div i.icon-sort')).toBeInTheDocument();
    expect(screen.getByLabelText('Sort Descending', { selector: 'button' })).toBeInTheDocument();
    expect(container.querySelector('button[aria-label="Sort Descending"] div i.icon-sort_down')).toBeInTheDocument();
    expect(screen.getByLabelText('Toggle previous activities', { selector: 'button' })).toBeInTheDocument();
    expect(screen.getByTestId('expand-icon')).toBeInTheDocument();
  });

  test('should show an author and date for each event', () => {
    const { container } = render(<HistoryWithEvents />);

    const events = container.querySelectorAll('div[data-qa="history-item"]');

    //number of lines with author names must be the same has the number as events
    expect(container.querySelectorAll('h4[data-qa="history-label"]').length).toBe(events.length);
    //number of lines with dates must be the same has the number as events
    expect(container.querySelectorAll('span[data-qa="history-date"]').length).toBe(events.length);
  });

  test('should render tooltip when on hover authors role', async () => {
    const { container } = render(<HistoryWithEvents />);

    expect(container.querySelector('h4[data-qa="history-label"]')).toBeInTheDocument(); //Event author

    const authorRoles = container.getElementsByClassName('history-action-role-indicator');
    expect(authorRoles[0].firstElementChild).toBeInTheDocument();

    if (authorRoles[0]?.firstElementChild) {
      fireEvent.focus(authorRoles[0].firstElementChild);
    }

    expect(container.querySelector('div[data-epo="epo-popover-${meta.version}"]')).toBeInTheDocument();
  });

  test('should have overflow control styles on event author element and not on comments', () => {
    const { container } = render(<HistoryWithEvents />);

    expect(container.querySelector('h4[data-qa="history-label"]')).toHaveStyle('overflow: hidden');
    expect(container.querySelector('h4[data-qa="history-label"]')).toHaveStyle('text-overflow: ellipsis');
    expect(container.querySelector('div[tabindex="0"] span')).not.toHaveStyle('overflow: hidden');
    expect(container.querySelector('div[tabindex="0"] span')).not.toHaveStyle('text-overflow: ellipsis');
  });

  test('should not have controls to expand/collapse comments on events', () => {
    render(<HistoryWithEvents />);
    expect(screen.queryByLabelText('Show more', { selector: 'button' })).toBeNull();
    expect(screen.queryByLabelText('Show less', { selector: 'button' })).toBeNull();
  });

  test('should not show message when there are no comments on events', () => {
    render(<HistoryWithEvents />);
    expect(screen.queryByText('- No Comments -')).toBeNull();
  });

  const inactiveButton = {
    backgroundColor: 'var(--epods--color-bg-toggle-active)',
    fill: 'var(--epods--color-text-button-toggle)',
    color: 'var(--epods--color-text-button-toggle-active)',
  };

  const activeButton = {
    backgroundColor: 'var(--epods--color-bg-toggle)',
    fill: 'var(--epods--color-text-button-toggle-active)',
    color: 'var(--epods--color-text-button-toggle)',
  };

  test('when button Sort Descending is clicked, it should change to active state and function to change sort order should be called', () => {
    const { container } = render(<HistoryWithEvents />);
    expect(container.querySelector('h4[data-qa="history-label"]')).toBeInTheDocument();
    expect(container.querySelector('span[data-qa="history-date"]')).toBeInTheDocument();

    //sort ascending button should be inactive and have according styles
    const sortAscButton = screen.getByLabelText('Sort Ascending', { selector: 'button' });
    expect(sortAscButton).toBeInTheDocument();
    expect(sortAscButton).toHaveStyle(`fill:${inactiveButton.fill}`);
    expect(sortAscButton).toHaveStyle(`backgroundColor:${inactiveButton.backgroundColor}`);

    //sort descending button should be active and have according styles
    const sortDescButton = screen.getByLabelText('Sort Descending', { selector: 'button' });
    expect(sortDescButton).toBeInTheDocument();
    expect(sortDescButton).toHaveStyle(`fill:${activeButton.fill}`);
    expect(sortDescButton).toHaveStyle(`backgroundColor:${activeButton.backgroundColor}`);

    fireEvent.click(sortDescButton);
    expect(onSortOrder).toHaveBeenCalled();

    //button styles should reverse
    expect(sortAscButton).toHaveStyle(`fill:${inactiveButton.fill}`);
    expect(sortAscButton).toHaveStyle(`backgroundColor:${inactiveButton.backgroundColor}`);
    expect(sortDescButton).toHaveStyle(`fill:${activeButton.fill}`);
    expect(sortDescButton).toHaveStyle(`backgroundColor:${activeButton.backgroundColor}`);
  });

  test('when expanded prop is true it should change and the icon and function to Toggle Screen should be called', async () => {
    const HistoryWithExpandedTrue = wrappedWithTheme(
      <History
        accessTime={Date.now()}
        historyEvents={historyEvents}
        sortOrderDirection="desc"
        expanded={true}
        onSortOrder={onSortOrder}
        onToggle={onToggleHistory}
        isLoading={false}
      />
    );

    render(<HistoryWithExpandedTrue />);
    expect(screen.getByLabelText('Toggle previous activities', { selector: 'button' })).toBeInTheDocument();

    expect(screen.queryByTestId('expand-icon')).toBeNull();
    expect(screen.getByTestId('collapsed-icon')).toBeInTheDocument();
  });
});
