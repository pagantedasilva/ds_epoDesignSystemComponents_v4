import React, { useState, useCallback, useMemo, memo } from 'react';
import { useStyletron } from '@epo/epods-react-components/lib/Themes';
import { Badge } from '@epo/epods-react-components/lib/Components/Badge';
import { H4, H5 } from '@epo/epods-react-components/lib/Components/Typography';
import { Panel } from '@epo/epods-react-components/lib/Components/Panel';
import HistoryHeaderActions from './Components/HistoryActions';
import HistoryContainer from './Components/HistoryContainer';
import HistoryHeader from './Components/HistoryHeader';
import HistoryItem from './Components/HistoryItem';
import { HistoryProps } from './types';
import { TopContainer, TopLeft, TopRight } from './Components/HistoryItemWrapper';
import LastEntryAction from './Components/LastEntryAction';

type ExpandedPanels = boolean[];

export const View = memo((props: HistoryProps) => {
  const {
    history,
    accessTime,
    onSortOrder,
    sortOrderDirection,
    expanded,
    onToggle,
    actionStatusDetails,
    customActionComponents,
    historyTitle = 'Previous activities',
    enhancedHistoryBody,
    numberOfLinesForComment = 4,
  } = props;
  const [expandedMainPanel, setExpandedMainPanel] = useState(true);
  const [currentPreviousActionsPanel, setcurrentPreviousActionsPanel] = useState(true);
  const [expandedPanels, setExpandedPanels] = useState<ExpandedPanels>(
    useMemo(() => history.pastActions.map(() => false), [history.pastActions])
  );
  const togglePanel = useCallback(
    (index: number) => {
      setExpandedPanels((prevState) => {
        prevState[index] = !prevState[index];
        return [...prevState];
      });
    },
    [setExpandedPanels]
  );
  const [css]: any = useStyletron();

  const viewed = useMemo(
    () =>
      Object.prototype.toString.call(accessTime) === '[object Date]'
        ? (accessTime as unknown as Date)
        : new Date(accessTime),
    [accessTime]
  );
  const noPreviousActions = history && !history.currentAction && history.totalCount <= 0;

  return (
    <HistoryContainer expanded={expanded ? 1 : 0}>
      {!noPreviousActions ? (
        <Panel
          size="mini"
          expanded={expandedMainPanel}
          onChange={() => setExpandedMainPanel(!expandedMainPanel)}
          title={
            <HistoryHeader>
              <H4
                id="history-header"
                className={`history-header my-auto ${css({
                  fontWeight: '600 !important',
                  color: 'var(--epods--history-header-color-text) !important',
                })}`}
              >
                {historyTitle}
              </H4>
              <Badge
                id="history-header-badge"
                className={`history-header-badge ml-s mr-m my-auto ${css({
                  minWidth: 'max-content !important',
                })}`}
              >
                {history.totalCount}
              </Badge>
              {!noPreviousActions && (
                <HistoryHeaderActions
                  onSortOrder={onSortOrder}
                  sortOrderDirection={sortOrderDirection}
                  onToggle={onToggle}
                  isHistoryExpanded={expanded}
                />
              )}
            </HistoryHeader>
          }
        >
          {history.currentAction && history.currentAction.entryList?.length > 0 && (
            <Panel
              hideBorder
              hideSeparator
              accordionList
              theme="phantom"
              size="compact"
              expanded={currentPreviousActionsPanel}
              onClick={() => setcurrentPreviousActionsPanel(!currentPreviousActionsPanel)}
              title={
                <HistoryHeader>
                  <TopContainer className="w-100">
                    <TopLeft>
                      <H5
                        id="history-current-action-label"
                        className={`history-current-action-label my-auto ${css({
                          marginBottom: 'auto !important',
                          fontWeight: '600 !important',
                          color: 'var(--epods--history-subheader-color-text) !important',
                        })}`}
                      >
                        {`${history.currentAction?.processName} (Selected)`}
                      </H5>
                      {history.currentAction?.entryList && (
                        <Badge
                          id="history-current-action-badge"
                          size="compact"
                          className={`history-current-action-badge ml-s mr-m ${css({
                            minWidth: 'max-content !important',
                            marginTop: 'auto',
                            marginBottom: 'auto',
                          })}`}
                        >
                          {history.currentAction.entryList.length}
                        </Badge>
                      )}
                    </TopLeft>
                    {history.currentAction && !currentPreviousActionsPanel && (
                      <TopRight>
                        <LastEntryAction
                          entries={history.currentAction?.entryList}
                          actionStatusDetails={actionStatusDetails}
                          customActionComponents={customActionComponents}
                        />
                      </TopRight>
                    )}
                  </TopContainer>
                </HistoryHeader>
              }
            >
              {history.currentAction.entryList.map((entry) => (
                <HistoryItem
                  {...entry}
                  key={entry.id}
                  sort={sortOrderDirection}
                  isCurrentUser={entry.isCurrentUser}
                  viewed={viewed}
                  actionStatusDetails={actionStatusDetails}
                  customActionComponents={customActionComponents}
                  actionData={entry?.actionData}
                  enhancedHistoryBody={enhancedHistoryBody}
                  enhancedHistoryBodyProps={entry?.enhancedHistoryBodyProps}
                  numberOfLinesForComment={numberOfLinesForComment}
                />
              ))}
            </Panel>
          )}

          {history?.pastActions &&
            history.pastActions.map((pastAction, index) => (
              <Panel
                key={index}
                onClick={() => togglePanel(index)}
                expanded={expandedPanels[index]}
                hideBorder
                hideSeparator
                accordionList
                theme="phantom"
                size="compact"
                title={
                  <HistoryHeader>
                    <TopContainer className="w-100">
                      <TopLeft>
                        <H5
                          id={`history-previous-action-header-${index}`}
                          className={`my-auto ${css({
                            marginBottom: 'auto !important',
                            fontWeight: '600 !important',
                            color: 'var(--epods--history-subheader-color-text) !important',
                          })}`}
                        >
                          {pastAction.processName}
                        </H5>
                        {pastAction.entryList && (
                          <Badge
                            size="compact"
                            className={`ml-s mr-m ${css({
                              minWidth: 'max-content !important',
                              marginTop: 'auto',
                              marginBottom: 'auto',
                            })}`}
                          >
                            {pastAction.entryList.length}
                          </Badge>
                        )}
                      </TopLeft>
                      {!expandedPanels[index] && (
                        <TopRight>
                          <LastEntryAction
                            entries={pastAction.entryList}
                            actionStatusDetails={actionStatusDetails}
                            customActionComponents={customActionComponents}
                          />
                        </TopRight>
                      )}
                    </TopContainer>
                  </HistoryHeader>
                }
              >
                {pastAction.entryList.map((entry) => (
                  <HistoryItem
                    {...entry}
                    key={entry.id}
                    sort={sortOrderDirection}
                    isCurrentUser={entry.isCurrentUser}
                    viewed={viewed}
                    actionStatusDetails={actionStatusDetails}
                    customActionComponents={customActionComponents}
                    actionData={entry?.actionData}
                    enhancedHistoryBody={enhancedHistoryBody}
                    enhancedHistoryBodyProps={entry?.enhancedHistoryBodyProps}
                    numberOfLinesForComment={numberOfLinesForComment}
                  />
                ))}
              </Panel>
            ))}
        </Panel>
      ) : (
        <div className="d-flex m-m">
          <H4
            id="history-header"
            className={`history-header ${css({
              marginBottom: 'auto !important',
              fontWeight: '600 !important',
              color: 'var(--epods--history-header-color-text) !important',
            })}`}
          >
            {historyTitle}
          </H4>
          <Badge className="ml-s history-badge">0</Badge>
        </div>
      )}
    </HistoryContainer>
  );
});
