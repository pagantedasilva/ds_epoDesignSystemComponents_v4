import React, { useState, useCallback, useMemo, memo } from 'react';
import { useStyletron } from '../../Themes';
import { Badge } from '../../Components/Badge';
import { H4, H5 } from '../Typography';
import { Panel } from '../../Components/Panel';
import HistoryHeaderActions from './Components/HistoryActions';
import HistoryContainer from './Components/HistoryContainer';
import HistoryHeader from './Components/HistoryHeader';
import HistoryItem from './Components/HistoryItem';
import { HistoryAction, HistoryProps } from './types';
import { TopContainer, TopLeft, TopRight, VerticalLineContainer } from './Components/HistoryItemWrapper';
import LastEntryAction from './Components/LastEntryAction';
import { getPhaseDetails } from './utils';
import moment from 'moment';

export const View = memo((props: HistoryProps) => {
    const {
        historyEvents,
        accessTime,
        onSortOrder,
        sortOrderDirection,
        expanded,
        onToggle,
        actionStatusDetails,
        customActionComponents,
        historyTitle = 'Previous activities',
        enhancedHistoryBody
    } = props;

    const [resetExpandCollapse, setResetExpandCollapse] = useState(false);

    const lastAction: HistoryAction | null = useMemo(() => {
        let lastActionEvent: HistoryAction | null = null;

        const allPastActions: any[] = historyEvents.flatMap(event => 
            event.pastActions?.map(action => ({
                phase: action.phase,
                processName: action.processName,
                entryDate: action.entryDate
            })) || []
        );

        if (allPastActions.length > 0) {
            lastActionEvent = allPastActions.sort((a, b) => new Date(b.entryDate).getTime() - new Date(a.entryDate).getTime())[0];
        }

        return lastActionEvent;
    }, [historyEvents]);

    const lastEventDate = moment(lastAction?.entryDate).format('DD.MM.YYYY');

    const generateDefaultState = useMemo(() => {
        const initialState: Record<string, boolean> = {};
        let firstCurrentActionSet = false;
        let firstPastActionSet = false;
        historyEvents.forEach((history, historyIndex) => {
            const phaseKey = history.phase || `null-${historyIndex}`;
            // Set the first current action panel to be opened by default
            if (history.currentAction && !firstCurrentActionSet) {
                initialState[`${phaseKey}-current`] = true;
                firstCurrentActionSet = true;
            } else {
                initialState[`${phaseKey}-current`] = false;
            }
            if (history.pastActions) {
                history.pastActions.forEach((pastAction, index) => {
                    const key = `${phaseKey}-${pastAction.id}`;
                    // Set the first past action panel to be opened by default
                    if (!firstPastActionSet && index === 0) {
                        initialState[key] = true;
                        firstPastActionSet = true;
                    } else {
                        initialState[key] = false;
                    }
                });
            }
        });
        return initialState;
    }, [historyEvents])

    const [expandedPanels, setExpandedPanels] = useState<Record<string, boolean>>(
        generateDefaultState
    );

    const handleMainPanelToggle = useCallback(() => {
        onToggle();

        if (!expanded) {
            setExpandedPanels(generateDefaultState);
        }
        setResetExpandCollapse(prev => !prev);
    }, [onToggle, expanded, generateDefaultState]);
    
    const togglePanel = useCallback(
        (key: string) => {
            setExpandedPanels(prevState => ({
                ...prevState,
                [key]: !prevState[key]
            }));
        },
        [setExpandedPanels],
    );

    const handleExpandCollapseAll = useCallback((expand) => {
        const newState = {};
        historyEvents.forEach((history, historyIndex) => {
            const phaseKey = history.phase || `null-${historyIndex}`;
            if (history.currentAction) {
                newState[`${phaseKey}-current`] = expand;
            }
            
            history.pastActions?.forEach(pastAction => {
                newState[`${phaseKey}-${pastAction.id}`] = expand;
            });
        });
        setExpandedPanels(newState);
    }, [historyEvents]);

    const [css]: any = useStyletron();

    const viewed = useMemo(
        () =>
            Object.prototype.toString.call(accessTime) === '[object Date]'
                ? ((accessTime as unknown) as Date)
                : new Date(accessTime),
        [accessTime],
    );

    const totalCount = useMemo(
        () => historyEvents.reduce((total, event) => total + event.totalCount, 0),
        [historyEvents]
    );

    const generatePanelKey = (phase: string | null, id: string, index: number) => {
        const phaseKey = phase || `null-${index}`;
        return `${phaseKey}-${id}`;
    };

    const noPreviousActions = historyEvents.every(history => (!history.currentAction || history.currentAction.entryList.length === 0) && history.totalCount <= 0);

    return (
        <HistoryContainer expanded={expanded ? 1 : 0}>
            {!noPreviousActions ? (
                <Panel
                    size="mini"
                    expanded={expanded}
                    onChange={handleMainPanelToggle}
                    title={
                        <HistoryHeader>
                            <H4
                                id="history-header"
                                className={`history-header my-auto ${css({
                                    fontWeight: '600 !important',
                                    color: 'var(--epods--color-bluegrey-800) !important',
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
                                {totalCount}
                            </Badge>
                            {!noPreviousActions && expanded && (
                                <HistoryHeaderActions
                                    onSortOrder={onSortOrder}
                                    sortOrderDirection={sortOrderDirection}
                                    onToggle={onToggle}
                                    isHistoryExpanded={expanded}
                                    onExpandCollapseAll={handleExpandCollapseAll}
                                    resetExpandCollapse={resetExpandCollapse}
                                />
                            )}
                            {!expanded && (
                                <TopRight className="ml-auto">
                                    <H4
                                        id="history-header"
                                        className={`history-header my-auto ${css({
                                            fontWeight: '600 !important',
                                            color: 'var(--epods--color-bluegrey-800) !important',
                                        })}`}
                                    >
                                        Last action:
                                    </H4>
                                    {lastAction?.phase && <Badge
                                        id="last-activity-phase-header-badge"
                                        backgroundColor={getPhaseDetails(lastAction.phase)?.backgroundColor}
                                        className={`last-activity-phase-header-badge ml-s mr-m my-auto ${css({
                                            minWidth: 'max-content !important',
                                            color: 'var(--epods--color-text-inverted)'
                                        })}`}
                                    >
                                        {lastAction?.phase}
                                    </Badge>}
                                    <div className="m-auto">
                                        <span>{lastAction?.processName}</span>
                                        <span className="ml-s">{lastEventDate}</span>
                                    </div>
                                </TopRight>
                            )}
                        </HistoryHeader>
                    }
                >
                    {historyEvents.map((history, historyIndex) => (
                        <React.Fragment key={historyIndex}>
                            {history.currentAction && history.currentAction.entryList?.length > 0 && (
                                <Panel
                                    hideBorder
                                    hideSeparator
                                    accordionList
                                    theme="phantom"
                                    size="compact"
                                    key={generatePanelKey(history.phase, 'current', historyIndex)}
                                    onClick={() => togglePanel(generatePanelKey(history.phase, 'current', historyIndex))}
                                    expanded={expandedPanels[generatePanelKey(history.phase, 'current', historyIndex)]}
                                    title={
                                        <HistoryHeader>
                                            <TopContainer className="w-100">
                                                <TopLeft>
                                                    {history.phase && <Badge
                                                        id="phase-header-badge"
                                                        backgroundColor={getPhaseDetails(history.currentAction.phase)?.backgroundColor}
                                                        className={`history-header-badge ml-s mr-m my-auto ${css({
                                                            minWidth: 'max-content !important',
                                                            color: 'var(--epods--color-text-inverted)'
                                                        })}`}
                                                    >
                                                        {history.currentAction.phase}
                                                    </Badge>}
                                                    <H5
                                                        id="history-current-action-label"
                                                        className={`history-current-action-label my-auto ${css({
                                                            marginBottom: 'auto !important',
                                                            fontWeight: '600 !important',
                                                            color: 'var(--epods--color-bluegrey-600) !important',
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
                                                {!expandedPanels[generatePanelKey(history.phase, 'current', historyIndex)] && (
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
                                    <VerticalLineContainer $isBlue={history.currentAction && history.currentAction.entryList.length > 0}>
                                        {history.currentAction.entryList.map(entry => (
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
                                            />
                                        ))}
                                    </VerticalLineContainer>
                                </Panel>
                            )}
                            {history?.pastActions &&
                                history.pastActions.map((pastAction, pastActionIndex) => (
                                    <Panel
                                        key={generatePanelKey(history.phase, pastAction.id, pastActionIndex)}
                                        onClick={() => togglePanel(generatePanelKey(history.phase, pastAction.id, pastActionIndex))}
                                        expanded={expandedPanels[generatePanelKey(history.phase, pastAction.id, pastActionIndex)]}
                                        hideBorder
                                        hideSeparator
                                        accordionList
                                        theme="phantom"
                                        size="compact"
                                        title={
                                            <HistoryHeader>
                                                <TopContainer className="w-100">
                                                    <TopLeft>
                                                        {history.phase && <Badge
                                                            id="phase-header-badge"
                                                            size="compact"
                                                            backgroundColor={getPhaseDetails(pastAction.phase)?.backgroundColor}
                                                            className={`phase-header-badge mr-s my-auto ${css({
                                                                minWidth: 'max-content !important',
                                                                color: 'var(--epods--color-text-inverted) !important'
                                                            })}`}
                                                        >
                                                            {pastAction.phase}
                                                        </Badge>}
                                                        <H5
                                                            id={`history-previous-action-header-${pastActionIndex}`}
                                                            className={`my-auto ${css({
                                                                marginBottom: 'auto !important',
                                                                fontWeight: '600 !important',
                                                                color: 'var(--epods--color-bluegrey-600) !important',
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
                                                    {!expandedPanels[generatePanelKey(history.phase, pastAction.id, pastActionIndex)] && (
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
                                        <VerticalLineContainer>
                                            {pastAction.entryList.map(entry => (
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
                                                />
                                            ))}
                                        </VerticalLineContainer>
                                    </Panel>
                                ))}
                        </React.Fragment>
                    ))}
                </Panel>
            ) : (
                <div className="d-flex m-m">
                    <H4
                        id="history-header"
                        className={`history-header ${css({
                            marginBottom: 'auto !important',
                            fontWeight: '600 !important',
                            color: 'var(--epods--color-bluegrey-800) !important',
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


