import * as React from 'react';
import { useStyletron } from '../../Themes';
import { Badge } from '../../Components/Badge';
import { ArrowDirection, FocusManager } from '../../Lib/FocusManager';
import { H3 } from '../Typography';
import HistoryActions from './Components/HistoryActions';
import HistoryContainer from './Components/HistoryContainer';
import HistoryHeader from './Components/HistoryHeader';
import HistoryItem from './Components/HistoryItem';
import HistoryWrapper from './Components/HistoryWrapper';
import { HistoryMode, HistoryProps } from './types';

export const View = (props: HistoryProps) => {
  const {
    events,
    accessTime,
    onSortOrder,
    sortOrderDirection,
    onDisplayMode = () => {},
    displayMode = 'list',
    expanded,
    onToggle,
    actionStatusDetails,
    customActionComponents,
    historyTitle = 'Previous actions',
    enhancedHistoryBody,
    hideMultipleViews = false,
  } = props;
  const [css]: any = useStyletron();
  const viewed =
    Object.prototype.toString.call(accessTime) === '[object Date]'
      ? (accessTime as unknown as Date)
      : new Date(accessTime);

  return (
    <HistoryContainer expanded={expanded ? 1 : 0}>
      <HistoryHeader>
        <H3
          id="history-label"
          className={`history-header ${css({ marginBottom: 'auto !important', fontWeight: '600 !important' })}`}
        >
          {historyTitle}
        </H3>
        {events && (
          <Badge className={`mt-auto mb-auto ml-s mr-m history-badge ${css({ minWidth: 'max-content !important' })}`}>
            {events.length}
          </Badge>
        )}
        <HistoryActions
          onChange={(mode: HistoryMode) => onDisplayMode(mode)}
          mode={displayMode}
          onSortOrder={onSortOrder}
          sortOrderDirection={sortOrderDirection}
          onToggle={onToggle}
          isHistoryExpanded={expanded}
          hideMultipleViews={hideMultipleViews}
        />
      </HistoryHeader>
      <FocusManager
        whitelistSelector={displayMode === 'list' ? 'div' : 'section'}
        direction={displayMode === 'list' ? ArrowDirection.UpDown : ArrowDirection.LeftRight}
      >
        <HistoryWrapper mode={displayMode}>
          {events.map((item) => (
            <HistoryItem
              {...item}
              key={item.id}
              mode={displayMode}
              sort={sortOrderDirection}
              isCurrentUser={item.isCurrentUser}
              viewed={viewed}
              actionStatusDetails={actionStatusDetails}
              customActionComponents={customActionComponents}
              actionData={item?.actionData}
              enhancedHistoryBody={enhancedHistoryBody}
              enhancedHistoryBodyProps={item?.enhancedHistoryBodyProps}
            />
          ))}
        </HistoryWrapper>
      </FocusManager>
    </HistoryContainer>
  );
};
