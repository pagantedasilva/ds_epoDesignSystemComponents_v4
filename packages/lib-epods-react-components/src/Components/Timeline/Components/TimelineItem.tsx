import moment from 'moment/moment';
import React from 'react';
import { useStyletron } from 'styletron-react';
import { focusRingNoGap } from '../../../Themes/base/focusRing';
import { Card } from '../../Card';
import { Link } from '../../Link';
import { RoleIndicator } from '../../Role-indicator';
import { H4 } from '../../Typography';
import PreviousAction from '../PreviousActions';
import { TimelineEvent } from '../types';
import { injectData } from '../utils';
import {
	BlueDot,
	BottomContainer,
	BottomRight,
	Comment,
	EventDate,
	NoComments,
	TimelineItemGridWrapper,
	TimelineItemWrapper,
	TopContainer,
	TopLeft,
	TopRight,
} from './TimelineItemWrapper';

export default function TimelineItem({
	role,
	date,
	note,
	name,
	mode,
	isCurrentUser,
	viewed,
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
	const [css]: any = useStyletron();
	const eventDate = moment(date).format('DD.MM.YYYY');
	const created = new Date(date);
	const showBlue = created > viewed;
	const SHOW_MORE = 'Show more';
	const SHOW_LESS = 'Show less';

	const CheckIfNoteIsNull = (note: string): any => {
		const searchNulls = note.replace('null;', '');
		switch (note) {
			case null:
				return '';
			case 'null':
				return ' ';
			case note:
				if (searchNulls) {
					return searchNulls;
				}
		}
	};

	React.useLayoutEffect(() => {
		if (!showLink && ref.current && ref.current.clientHeight > 45) {
			setShowLink(true);
			setShowMore(true);
		}
	}, [ref, showLink]);

	return mode === 'grid' ? (
		<Card
			tabIndex={0}
			className={'m-xs ' + css({ ':focus-visible': focusRingNoGap })}
			hideSeparator
			header={
				<TopContainer>
					<TopLeft>
						{showBlue && <BlueDot />}
						<RoleIndicator
							size="mini"
							className="w-auto mr-s"
							onlyAvatar
							name={name}
							code={role}
							outlined={!isCurrentUser}
							nameTooltipPlacement="right"
							tooltipPlacement="right"
						/>
						<H4
							className="mt-auto mb-auto mr-s text-bold"
							data-qa="timeline-label"
							style={{ fontWeight: '600' }}
						>
							{name}
						</H4>
					</TopLeft>
				</TopContainer>
			}
			overrides={{
				Body: {
					style: { paddingTop: 0 },
				},
			}}
		>
			<TimelineItemGridWrapper>
				{note ? (
					<Comment ref={ref} ellipsis={showMore} gridItem={true}>
						{CheckIfNoteIsNull(note)}
					</Comment>
				) : (
					<NoComments>- No Comments -</NoComments>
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
				<BottomContainer isGridItem>
					<PreviousAction
						action={action}
						taskKey={taskKey}
						dissenting={dissenting}
						actionStatusDetails={actionStatusDetails}
						customActionComponents={customActionComponents}
						actionData={actionData}
						isCurrentUser={isCurrentUser}
						grid
					/>
					<BottomRight className="ml-s">
						<EventDate data-qa="timeline-date">{eventDate}</EventDate>
					</BottomRight>
				</BottomContainer>
			</TimelineItemGridWrapper>
		</Card>
	) : (
		<TimelineItemWrapper tabIndex={0} className={`mt-xs eporolename-timeline-list ${css({ marginRight: '3px', marginLeft: '3px' })}`}>
			<TopContainer>
				<TopLeft>
					<RoleIndicator
						size="mini"
						className="w-auto mr-s"
						onlyAvatar
						name={name}
						code={role}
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
				{note && (
					<Comment ref={ref} ellipsis={showMore} gridItem={true} className={css({ marginTop: '8px' })}>
						{CheckIfNoteIsNull(note)}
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
				{enhancedTimelineBodyProps && React.isValidElement(enhancedTimelineBody) && injectData(enhancedTimelineBody, enhancedTimelineBodyProps)}
			</TimelineItemGridWrapper>
		</TimelineItemWrapper>
	);
}
