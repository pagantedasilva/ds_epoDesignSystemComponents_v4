import * as React from 'react';
import { useStyletron } from '../../Themes';
import { Badge } from '../../Components/Badge';
import { ArrowDirection, FocusManager } from '../../Lib/FocusManager';
import { H3 } from '../Typography';
import TimelineActions from './Components/TimelineActions';
import TimelineContainer from './Components/TimelineContainer';
import TimelineHeader from './Components/TimelineHeader';
import TimelineItem from './Components/TimelineItem';
import TimelineWrapper from './Components/TimelineWrapper';
import { TimelineMode, TimelineProps } from './types';

export const View = (props: TimelineProps) => {
	const {
		events,
		accessTime,
		onSortOrder,
		sortOrderDirection,
		onDisplayMode = () => { },
		displayMode = 'list',
		expanded,
		onToggle,
		actionStatusDetails,
		customActionComponents,
		timelineTitle = 'Previous actions',
		enhancedTimelineBody,
		hideMultipleViews = false,
	} = props;
	const [css]: any = useStyletron();
	const viewed =
		Object.prototype.toString.call(accessTime) === '[object Date]'
			? ((accessTime as unknown) as Date)
			: new Date(accessTime);

	return (
		<TimelineContainer expanded={expanded ? 1 : 0}>
			<TimelineHeader>
				<H3 id="timeline-label" className={`timeline-header ${css({ marginBottom: 'auto !important', fontWeight: '600 !important' })}`}>
					{timelineTitle}
				</H3>
				{events && <Badge className={`mt-auto mb-auto ml-s mr-m timeline-badge ${css({ minWidth: 'max-content !important' })}`}>{events.length}</Badge>}
				<TimelineActions
					onChange={(mode: TimelineMode) => onDisplayMode(mode)}
					mode={displayMode}
					onSortOrder={onSortOrder}
					sortOrderDirection={sortOrderDirection}
					onToggle={onToggle}
					isTimelineExpanded={expanded}
					hideMultipleViews={hideMultipleViews}
				/>
			</TimelineHeader>
			<FocusManager
				whitelistSelector={displayMode === 'list' ? 'div' : 'section'}
				direction={displayMode === 'list' ? ArrowDirection.UpDown : ArrowDirection.LeftRight}
			>
				<TimelineWrapper mode={displayMode}>
					{events.map(item => (
						<TimelineItem
							{...item}
							key={item.id}
							mode={displayMode}
							sort={sortOrderDirection}
							isCurrentUser={item.isCurrentUser}
							viewed={viewed}
							actionStatusDetails={actionStatusDetails}
							customActionComponents={customActionComponents}
							actionData={item?.actionData}
							enhancedTimelineBody={enhancedTimelineBody}
							enhancedTimelineBodyProps={item?.enhancedTimelineBodyProps}
						/>
					))}
				</TimelineWrapper>
			</FocusManager>
		</TimelineContainer>
	);
};
