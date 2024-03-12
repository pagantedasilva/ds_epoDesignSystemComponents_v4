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
import { Spinner } from '../Spinner';
import { Skeleton } from '../Skeleton';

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
        enhancedHistoryBody,
        isLoading = false
    } = props;
    const [expandedMainPanel, setExpandedMainPanel] = useState(true);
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
    
    const generatePanelKey = (phase: string | null, action: any, index: number) => {
        const phaseKey = phase ? `${phase}-${action.id}` : `null-${action.id}-${index}`;
        return `${phaseKey}-${index}`;
    };

    const generateDefaultState = useMemo(() => {
        const initialState = {};
        let firstCurrentActionSet = false;
        let firstPastActionSet = false;
    
        historyEvents.forEach((history, historyIndex) => {
            if (history.currentAction) {
                const currentActionKey = generatePanelKey(history.phase, history.currentAction, historyIndex);
                initialState[currentActionKey] = !firstCurrentActionSet;
                if (!firstCurrentActionSet) firstCurrentActionSet = true;
            }
    
            history.pastActions?.forEach((pastAction, pastActionIndex) => {
                const pastActionKey = generatePanelKey(history.phase, pastAction, pastActionIndex);
                initialState[pastActionKey] = !firstPastActionSet && pastActionIndex === 0;
                if (!firstPastActionSet && pastActionIndex === 0) firstPastActionSet = true;
            });
        });
    
        return initialState;
    }, [historyEvents]);

    const [expandedPanels, setExpandedPanels] = useState(() => generateDefaultState);

    const handleMainPanelToggle = useCallback(() => {
        if (!expandedMainPanel) {
            setExpandedPanels(generateDefaultState);
        }
        setResetExpandCollapse(prev => !prev);
        setExpandedMainPanel(!expandedMainPanel);
    }, [expandedMainPanel, generateDefaultState]);

    const togglePanel = useCallback(
        (key: string) => {
            setExpandedPanels(prevState => ({
                ...prevState,
                [key]: !prevState[key]
            }));
        },
        [setExpandedPanels],
    );

    const onKeyDown = useCallback(
        (arg: KeyboardEvent, focusedPanelKey: string) => {
            if (typeof arg !== 'string' && 'key' in arg) {
                const code = arg.key || arg.keyCode;
                if (arg.type === 'keydown' && (code === 'Enter' || code === ' ' || code === 13 || code === 32)) {
                    arg.preventDefault();
                    setExpandedPanels(prevState => ({
                        ...prevState,
                        [focusedPanelKey]: !prevState[focusedPanelKey]
                    }));
                }
            }
        },
        [setExpandedPanels]
    );

    const handleExpandCollapseAll = useCallback((expand) => {
        const newState = {};
        historyEvents.forEach((history, historyIndex) => {
            if (history.currentAction) {
                const currentActionKey = generatePanelKey(history.phase, history.currentAction, historyIndex);
                newState[currentActionKey] = expand;
            }

            history.pastActions?.forEach((pastAction, pastActionIndex) => {
                const pastActionKey = generatePanelKey(history.phase, pastAction, pastActionIndex);
                newState[pastActionKey] = expand;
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

    const noPreviousActions = historyEvents.length <= 0;

    return (
        <HistoryContainer expanded={expanded ? 1 : 0}>
            {!noPreviousActions ? (
                <Panel
                    size="mini"
                    expanded={expandedMainPanel}
                    onChange={handleMainPanelToggle}
                    title={
                        <HistoryHeader>
                            <H4
                                id="history-header"
                                className={`history-header my-auto ${css({
                                    fontWeight: '600 !important',
                                    color: 'var(--epods--color-bluegrey-800) !important',
                                    whiteSpace: 'nowrap'
                                })}`}
                            >
                                {historyTitle}
                            </H4>
                            {isLoading && !expandedMainPanel && (
                                <>
                                    <Spinner className="ml-m my-auto total-count-spinner" />
                                    <div className={`skeleton-header ${css({
                                        marginLeft: '70px',
                                        marginTop: 'auto',
                                        marginBottom: 'auto',
                                        width: '100%'
                                    })}`}>
                                        <Skeleton animation height="18px" />
                                    </div>
                                </>
                            )}
                            {!isLoading && <Badge
                                id="history-header-badge"
                                className={`history-header-badge ml-s mr-m my-auto ${css({
                                    minWidth: 'max-content !important',
                                })}`}
                            >
                                {totalCount}
                            </Badge>}
                            {expandedMainPanel && isLoading && <div className={`mx-s ${css({
                                marginTop: 'auto',
                                marginBottom: 'auto',
                            })}`}>
                                <Skeleton animation height="22px" width="24px" />
                            </div>}
                            {!isLoading && !expandedMainPanel && (
                                <>
                                    <TopRight className={`${css({ marginLeft: 'auto', minHeight: '30px' })}`}>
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
                                </>
                            )}
                            {expandedMainPanel && <HistoryHeaderActions
                                onSortOrder={onSortOrder}
                                sortOrderDirection={sortOrderDirection}
                                onToggle={onToggle}
                                isHistoryExpanded={expanded}
                                onExpandCollapseAll={handleExpandCollapseAll}
                                resetExpandCollapse={resetExpandCollapse}
                                isLoading={isLoading}
                            />}
                        </HistoryHeader>
                    }
                >
                    {!isLoading && historyEvents.map((history, historyIndex) => (
                        <React.Fragment key={historyIndex}>
                            {history.currentAction && history.currentAction.entryList?.length > 0 && (
                                <Panel
                                    hideBorder
                                    hideSeparator
                                    accordionList
                                    theme="phantom"
                                    size="compact"
                                    key={generatePanelKey(history.phase, history.currentAction, historyIndex)}
                                    onClick={() => togglePanel(generatePanelKey(history.phase, history.currentAction, historyIndex))}
                                    expanded={expandedPanels[generatePanelKey(history.phase, history.currentAction, historyIndex)]}
                                    title={
                                        <HistoryHeader>
                                            <TopContainer className="w-100">
                                                <TopLeft>
                                                    {history.phase && history.currentAction.phase && <Badge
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
                                                {!expandedPanels[generatePanelKey(history.phase, history.currentAction, historyIndex)] && (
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
                                        key={generatePanelKey(history.phase, pastAction, pastActionIndex)}
                                        onClick={() => togglePanel(generatePanelKey(history.phase, pastAction, pastActionIndex))}
                                        expanded={expandedPanels[generatePanelKey(history.phase, pastAction, pastActionIndex)]}
                                        hideBorder
                                        onKeyDown={(event: KeyboardEvent) => onKeyDown(event, generatePanelKey(history.phase, pastAction, pastActionIndex))}
                                        hideSeparator
                                        accordionList
                                        theme="phantom"
                                        size="compact"
                                        title={
                                            <HistoryHeader>
                                                <TopContainer className="w-100">
                                                    <TopLeft>
                                                        {history.phase && pastAction.phase && <Badge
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
                                                    {!expandedPanels[generatePanelKey(history.phase, pastAction, pastActionIndex)] && (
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
                    {isLoading && <div className={`${css({
                        position: 'relative',
                        height: '100%',
                        width: '100%'
                    })}`}>
                        <Skeleton animation height="342px" width="100%" />
                        <div className={
                            css({
                                position: 'absolute',
                                top: '0',
                                left: '0',
                                right: '0',
                                bottom: '0',
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center'
                            })
                        }>
                            <Spinner loadingText size="large" />
                        </div>

                    </div>}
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