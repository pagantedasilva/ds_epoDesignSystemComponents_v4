import moment from 'moment/moment';
import React from 'react';
import { Link } from '../../Link';
import { RoleIndicator } from '../../Role-indicator';
import { H4 } from '../../Typography';
import PreviousAction from '../PreviousActions';
import { TimelineEvent } from '../types';
import { getUserRole, injectData } from '../utils';
import {
	Comment,
	EventDate,
	TimelineItemGridWrapper,
	TimelineItemWrapper,
	TopContainer,
	TopLeft,
	TopRight,
} from './TimelineItemWrapper';

export default function TimelineItem({
	creationTime,
	viewed,
	comment,
	author,
	isCurrentUser,
	dissenting,
	action,
	taskKey,
	actionStatusDetails,
	customActionComponents,
	actionData,
	enhancedTimelineBody,
	enhancedTimelineBodyProps,
}: TimelineEvent) {
	const ref = React.createRef<HTMLSpanElement>();
	const [showMore, setShowMore] = React.useState(false);
	const [showLink, setShowLink] = React.useState(false);

	//TODO: Check with PWB UX if we still show the blue dot on the item...
	const eventDate = moment(creationTime).format('DD.MM.YYYY');
	const name = `${author?.firstName || ''} ${author?.lastName || ''}`;
	const SHOW_MORE = 'Show more';
	const SHOW_LESS = 'Show less';

	React.useLayoutEffect(() => {
		if (!showLink && ref.current && ref.current.clientHeight > 45) {
			setShowLink(true);
			setShowMore(true);
		}
	}, [ref, showLink]);

	return (
		<TimelineItemWrapper tabIndex={0} className="mt-xs eporolename-timeline-list">
			<TopContainer>
				<TopLeft>
					<RoleIndicator
						size="mini"
						className="w-auto mr-s"
						onlyAvatar
						name={name}
						code={author && author.role ? getUserRole(author.role) : 'NA'}
						outlined={!isCurrentUser}
						tooltipPlacement="left"
					/>
					<H4
						className="mt-auto mb-auto mr-s text-bold"
						style={{
							whiteSpace: 'nowrap',
							overflow: 'hidden',
							textOverflow: 'ellipsis',
							fontWeight: '600',
						}}
						data-qa="timeline-label"
					>
						{name}
					</H4>
				</TopLeft>
				<TopRight>
					<PreviousAction
						action={action}
						taskKey={taskKey}
						dissenting={dissenting}
						actionStatusDetails={actionStatusDetails}
						customActionComponents={customActionComponents}
						actionData={actionData}
						isCurrentUser={isCurrentUser}
					/>
					<EventDate data-qa="timeline-date" className="ml-s">
						{eventDate}
					</EventDate>
				</TopRight>
			</TopContainer>

			<TimelineItemGridWrapper>
				{comment && (
					<Comment ref={ref} ellipsis={showMore}>
						{comment}
					</Comment>
				)}
				{showLink && (
					<Link
						as="button"
						data-qa="show-more"
						className="w-fitcontent mt-s mb-s"
						onClick={() => setShowMore(!showMore)}
					>
						{showMore ? SHOW_MORE : SHOW_LESS}
					</Link>
				)}
				{enhancedTimelineBodyProps &&
					React.isValidElement(enhancedTimelineBody) &&
					injectData(enhancedTimelineBody, enhancedTimelineBodyProps)}
			</TimelineItemGridWrapper>
		</TimelineItemWrapper>
	);
}
