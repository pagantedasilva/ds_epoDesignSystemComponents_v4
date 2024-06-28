import React, { useState, useCallback, useMemo, memo, useEffect } from 'react';
import { useStyletron } from '@epo/epods-react-components/lib/Themes';
import { Badge } from '@epo/epods-react-components/lib/Components/Badge';
import { H4, H5 } from '@epo/epods-react-components/lib/Components/Typography';
import { Panel } from '@epo/epods-react-components/lib/Components/Panel';
import HistoryHeaderActions from './Components/HistoryActions';
import HistoryContainer from './Components/HistoryContainer';
import HistoryHeader from './Components/HistoryHeader';
import HistoryItem from './Components/HistoryItem';
import { HistoryAction, HistoryProps } from './types';
import { TopContainer, TopLeft, TopRight, VerticalLineContainer } from './Components/HistoryItemWrapper';
import LastEntryAction from './Components/LastEntryAction';
import { getPhaseDetails } from './utils';
import moment from 'moment';
import { Spinner } from '@epo/epods-react-components/lib/Components/Spinner';
import { useResizeDetector } from 'react-resize-detector';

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
        isLoading = false,
        onExpandCollapseState,
        expandCollapseState
    } = props;
    const [expandedMainPanel, setExpandedMainPanel] = useState(true);
    const [resetExpandCollapse, setResetExpandCollapse] = useState(false);
	const { width, height, ref: containerRef } = useResizeDetector<HTMLDivElement>({});
	const [hideName, setHideName] = React.useState("")
    
	React.useEffect(() => {
		if (width && width < 650) {
			setHideName("hide-role-names");
		} else {
			setHideName("");
		}
	}, [width]);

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
            lastActionEvent = allPastActions.sort((a, b) => {
                const dateA = isNaN(a.entryDate) ? new Date(a.entryDate).getTime() : parseInt(a.entryDate);
                const dateB = isNaN(b.entryDate) ? new Date(b.entryDate).getTime() : parseInt(b.entryDate);

                return dateB - dateA;
            })[0];
        }

        return lastActionEvent;
    }, [historyEvents]);

    const lastEventDate = moment(lastAction?.entryDate).format('DD.MM.YYYY');
    
    const generatePanelKey = (historyIndex: number, isCurrentAction = false) => {
        return isCurrentAction ? `current-${historyIndex}` : `past-${historyIndex}`;
    };

    const createDefaultState = (historyEvents) => {
        const initialState = {};
        let firstCurrentActionSet = false;
        let firstPastActionSet = false;

        historyEvents.forEach((history, historyIndex) => {
            if (history.currentAction) {
                const currentActionKey = generatePanelKey(historyIndex, true);
                initialState[currentActionKey] = !firstCurrentActionSet;
                if (!firstCurrentActionSet) firstCurrentActionSet = true;
            }

            history.pastActions?.forEach((_pastAction, pastActionIndex) => {
                const pastActionKey = generatePanelKey(pastActionIndex);
                initialState[pastActionKey] = !history.currentAction && !firstPastActionSet && pastActionIndex === 0;
                if (!firstPastActionSet && pastActionIndex === 0) firstPastActionSet = true;
            });
        });

        return initialState;
    };

    const [expandedPanels, setExpandedPanels] = useState(() => createDefaultState(historyEvents));

    const generateDefaultState = useMemo(() => createDefaultState(historyEvents), [historyEvents]);

    const handleMainPanelToggle = useCallback(() => {
        if (!expandedMainPanel) {
            setExpandedPanels(generateDefaultState);
        }
        setResetExpandCollapse(prev => !prev);
        setExpandedMainPanel(!expandedMainPanel);
    }, [expandedMainPanel]);

    const togglePanel = useCallback(
        (key: string) => {
            setResetExpandCollapse(prev => !prev);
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
        if (!expand) {
           setExpandedPanels(generateDefaultState);

            return;
        }

        setExpandedPanels(currentExpandedPanels => {
            const newState = { ...currentExpandedPanels };
            historyEvents.forEach((history, historyIndex) => {
                if (history.currentAction) {
                    const currentActionKey = generatePanelKey(historyIndex, true);
                    newState[currentActionKey] = expand;
                }
    
                history.pastActions?.forEach((_pastAction, pastActionIndex) => {
                    const pastActionKey = generatePanelKey(pastActionIndex);
                    newState[pastActionKey] = expand;
                });
            });
            return newState;
        });
    }, [historyEvents]);

    useEffect(() => {
        if (historyEvents && historyEvents.length > 0) {
            setExpandedPanels(generateDefaultState);
        }
    }, [historyEvents.length]);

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
        <div ref={containerRef} className={hideName}>
            <style>
                {`.hide-role-names [data-epo="epo-roleindicator"] {
                max-width: 30px !important;
                }`}
            </style>
        <HistoryContainer expanded={expanded ? 1 : 0}>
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
                            <Spinner className="ml-m my-auto total-count-spinner" />
                        )}
                        {!isLoading && <Badge
                            id="history-header-badge"
                            className={`history-header-badge ml-s mr-m my-auto ${css({
                                minWidth: 'max-content !important',
                            })}`}
                        >
                            {totalCount}
                        </Badge>}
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
                                        className={`last-activity-phase-header-badge mr-m my-auto ${css({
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
                            onExpandCollapseState={onExpandCollapseState}
                            expandCollapseState={expandCollapseState}
                            onToggle={onToggle}
                            isHistoryExpanded={expanded}
                            onExpandCollapseAll={handleExpandCollapseAll}
                            resetExpandCollapse={resetExpandCollapse}
                            isLoading={isLoading}
                        />}
                    </HistoryHeader>
                }
            >
                {isLoading && (
                    <div className={`${css({
                        position: 'relative',
                        height: '342px',
                        width: '100%'
                    })}`}>
                        <div className={css({
                            position: 'absolute',
                            top: '0',
                            left: '0',
                            right: '0',
                            bottom: '0',
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center'
                        })}>
                            <Spinner loadingText size="large" />
                        </div>
                    </div>
                )}
                {!isLoading && !noPreviousActions && historyEvents.map((history, historyIndex) => (
                    <>
                        {history.currentAction && history.currentAction.entryList?.length > 0 && (
                            <Panel
                                hideBorder
                                hideSeparator
                                accordionList
                                theme="phantom"
                                size="compact"
                                key={generatePanelKey(historyIndex, true)}
                                onClick={() => togglePanel(generatePanelKey(historyIndex, true))}
                                expanded={expandedPanels[generatePanelKey(historyIndex, true)]}
                                title={
                                    <HistoryHeader>
                                        <TopContainer className="w-100">
                                            <TopLeft>
                                                {history.phase && history.currentAction.phase && <Badge
                                                    id="phase-header-badge"
                                                    size="compact"
                                                    backgroundColor={getPhaseDetails(history.currentAction.phase)?.backgroundColor}
                                                    className={`phase-header-badge mr-s my-auto ${css({
                                                        minWidth: 'max-content !important',
                                                        color: 'var(--epods--color-text-inverted) !important'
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
                                                   <span className="mr-s">{`${history.currentAction?.processName} (Selected)`}</span> 
                                                   </H5>
                                                {history.currentAction?.entryList && (
                                                    <Badge
                                                        id="history-current-action-badge"
                                                        size="compact"
                                                        className={`history-current-action-badge mr-m ${css({
                                                            minWidth: 'max-content !important',
                                                            marginTop: 'auto',
                                                            marginBottom: 'auto',
                                                        })}`}
                                                    >
                                                        {history.currentAction.entryList.length}
                                                    </Badge>
                                                )}
                                            </TopLeft>
                                            {!expandedPanels[generatePanelKey(historyIndex, true)] && (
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
                                    key={generatePanelKey(pastActionIndex)}
                                    onClick={() => togglePanel(generatePanelKey(pastActionIndex))}
                                    expanded={expandedPanels[generatePanelKey(pastActionIndex)]}
                                    hideBorder
                                    onKeyDown={(event: KeyboardEvent) => onKeyDown(event, generatePanelKey(pastActionIndex))}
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
                                                        <span className="mr-s">{pastAction.processName}</span>
                                                        </H5>
                                                    {pastAction.entryList && (
                                                        <Badge
                                                            size="compact"
                                                            className={` mr-m ${css({
                                                                minWidth: 'max-content !important',
                                                                marginTop: 'auto',
                                                                marginBottom: 'auto',
                                                            })}`}
                                                        >
                                                            {pastAction.entryList.length}
                                                        </Badge>
                                                    )}
                                                </TopLeft>
                                                {!expandedPanels[generatePanelKey(pastActionIndex)] && (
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
                    </>
                ))}
                {!isLoading && noPreviousActions && (
                    <div className="d-flex m-m">
                        <H4
                            id="history-header"
                            className={`history-header mr-m ${css({
                                marginBottom: 'auto !important',
                                fontWeight: '600 !important',
                                color: 'var(--epods--color-bluegrey-800) !important',
                            })}`}
                        >
                            <span className="mr-s">{historyTitle}</span>
                            </H4>
                            <Badge className="history-badge">0</Badge>
                    </div>
                )}
            </Panel>
        </HistoryContainer>
        </div>
    );
});
