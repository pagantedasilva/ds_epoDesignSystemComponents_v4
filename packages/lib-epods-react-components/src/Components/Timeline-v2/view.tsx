import * as React from 'react';
import { useStyletron } from '../../Themes';
import { Badge } from '../../Components/Badge';
import { H4, H5 } from '../Typography';
import { Panel, StatefulPanel } from '../../Components/Panel';
import TimelineHeaderActions from './Components/TimelineActions';
import TimelineContainer from './Components/TimelineContainer';
import TimelineHeader from './Components/TimelineHeader';
import TimelineItem from './Components/TimelineItem';
import { TimelineProps } from './types';
import { TopContainer, TopLeft, TopRight } from './Components/TimelineItemWrapper';
import LastEntryAction from './Components/LastEntryAction';

type ExpandedPanels = boolean[];

export const View = React.memo((props: TimelineProps) => {
	const {
		timeline,
		accessTime,
		onSortOrder,
		sortOrderDirection,
		expanded,
		onToggle,
		actionStatusDetails,
		customActionComponents,
		timelineTitle = 'Previous activities',
		enhancedTimelineBody,
		numberOfLinesForComment = 4,
	} = props;
	const [expandedMainPanel, setExpandedMainPanel] = React.useState(true);
	const [currentPreviousActionsPanel, setcurrentPreviousActionsPanel] = React.useState(true);
	const [expandedPanels, setExpandedPanels] = React.useState<ExpandedPanels>(
		React.useMemo(() => timeline.pastActions.map(() => false), [timeline.pastActions]),
	);
	const togglePanel = React.useCallback(
		(index: number) => {
			setExpandedPanels(prevState => {
				prevState[index] = !prevState[index];
				return [...prevState];
			});
		},
		[setExpandedPanels],
	);
	const [css]: any = useStyletron();

	const viewed = React.useMemo(
		() =>
			Object.prototype.toString.call(accessTime) === '[object Date]'
				? ((accessTime as unknown) as Date)
				: new Date(accessTime),
		[accessTime],
	);
	const noPreviousActions = timeline && !timeline.currentAction && timeline.totalCount <= 0;

	return (
		<TimelineContainer expanded={expanded ? 1 : 0}>
			{!noPreviousActions ? (
				<Panel
					size="mini"
					expanded={expandedMainPanel}
					onChange={() => setExpandedMainPanel(!expandedMainPanel)}
					title={
						<TimelineHeader>
							<H4
								id="timeline-header"
								className={`timeline-header my-auto ${css({
									fontWeight: '600 !important',
									color: 'var(--epods--color-bluegrey-800) !important',
								})}`}
							>
								{timelineTitle}
							</H4>
							<Badge
								id="timeline-header-badge"
								className={`timeline-header-badge ml-s mr-m my-auto ${css({
									minWidth: 'max-content !important',
								})}`}
							>
								{timeline.totalCount}
							</Badge>
							{!noPreviousActions && (
								<TimelineHeaderActions
									onSortOrder={onSortOrder}
									sortOrderDirection={sortOrderDirection}
									onToggle={onToggle}
									isTimelineExpanded={expanded}
								/>
							)}
						</TimelineHeader>
					}
				>
					{timeline.currentAction && timeline.currentAction.entryList?.length > 0 && (
						<Panel
							hideBorder
							hideSeparator
							accordionList
							theme="phantom"
							size="compact"
							expanded={currentPreviousActionsPanel}
							onClick={() => setcurrentPreviousActionsPanel(!currentPreviousActionsPanel)}
							title={
								<TimelineHeader>
									<TopContainer className="w-100">
										<TopLeft>
											<H5
												id="timeline-current-action-label"
												className={`timeline-current-action-label my-auto ${css({
													marginBottom: 'auto !important',
													fontWeight: '600 !important',
													color: 'var(--epods--color-bluegrey-600) !important',
												})}`}
											>
												{`${timeline.currentAction?.processName} (Selected)`}
											</H5>
											{timeline.currentAction?.entryList && (
												<Badge
													id="timeline-current-action-badge"
													size="compact"
													className={`timeline-current-action-badge ml-s mr-m ${css({
														minWidth: 'max-content !important',
														marginTop: 'auto',
														marginBottom: 'auto',
													})}`}
												>
													{timeline.currentAction.entryList.length}
												</Badge>
											)}
										</TopLeft>
										{timeline.currentAction && !currentPreviousActionsPanel && (
											<TopRight>
												<LastEntryAction
													entries={timeline.currentAction?.entryList}
													actionStatusDetails={actionStatusDetails}
													customActionComponents={customActionComponents}
												/>
											</TopRight>
										)}
									</TopContainer>
								</TimelineHeader>
							}
						>
							{timeline.currentAction.entryList.map(entry => (
								<TimelineItem
									{...entry}
									key={entry.id}
									sort={sortOrderDirection}
									isCurrentUser={entry.isCurrentUser}
									viewed={viewed}
									actionStatusDetails={actionStatusDetails}
									customActionComponents={customActionComponents}
									actionData={entry?.actionData}
									enhancedTimelineBody={enhancedTimelineBody}
									enhancedTimelineBodyProps={entry?.enhancedTimelineBodyProps}
									numberOfLinesForComment={numberOfLinesForComment}
								/>
							))}
						</Panel>
					)}

					{timeline?.pastActions &&
						timeline.pastActions.map((pastAction, index) => (
							<StatefulPanel
								key={index}
								onClick={() => togglePanel(index)}
								hideBorder
								hideSeparator
								accordionList
								theme="phantom"
								size="compact"
								title={
									<TimelineHeader>
										<TopContainer className="w-100">
											<TopLeft>
												<H5
													id={`timeline-previous-action-header-${index}`}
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
									</TimelineHeader>
								}
							>
								{pastAction.entryList.map(entry => (
									<TimelineItem
										{...entry}
										key={entry.id}
										sort={sortOrderDirection}
										isCurrentUser={entry.isCurrentUser}
										viewed={viewed}
										actionStatusDetails={actionStatusDetails}
										customActionComponents={customActionComponents}
										actionData={entry?.actionData}
										enhancedTimelineBody={enhancedTimelineBody}
										enhancedTimelineBodyProps={entry?.enhancedTimelineBodyProps}
										numberOfLinesForComment={numberOfLinesForComment}
									/>
								))}
							</StatefulPanel>
						))}
				</Panel>
			) : (
				<div className="d-flex m-m">
					<H4
						id="timeline-header"
						className={`timeline-header ${css({
							marginBottom: 'auto !important',
							fontWeight: '600 !important',
							color: 'var(--epods--color-bluegrey-800) !important',
						})}`}
					>
						{timelineTitle}
					</H4>
					<Badge className="ml-s timeline-badge">0</Badge>
				</div>
			)}
		</TimelineContainer>
	);
});
