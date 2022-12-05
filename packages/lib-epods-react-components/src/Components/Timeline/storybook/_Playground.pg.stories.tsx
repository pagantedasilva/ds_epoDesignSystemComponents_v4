import React, { useCallback, useState } from 'react';
import { RoleIndicator } from '../../Role-indicator';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { argTypes } from './config/argTypes';
import { Timeline } from '../index';
import { SortOrder, TimelineMode, TimelineEvent } from '../types';
import * as orderEvents from '../MockData/timelineData.json';
import { H3 } from '../../Typography';
import TaskKeys from './../MockData/ActionStatusLabels'; 

export default {
	title: 'EPO/Timeline',
	component: RoleIndicator,
	argTypes: argTypes,
	args: {
		story: 'prod',
	},
	parameters: {
		epo: 'drupal-playground',
		docs: {
			page: () => (
				<div className="docstable">
					<style>{playgroundStyles}</style>
					<Primary />
					<ArgsTable story={PRIMARY_STORY} />
				</div>
			),
		},
	},
};

const makeSelectEvents = orderEvents.entries.map(
	({ id, author, creationTime, comment, type, dissenting, action, taskKey }) => ({
		id,
		role: 'NA', // Use placeholder until available.
		date: new Date(),
		type,
		icon: type,
		latest: true,
		name: `${author?.firstName || ''} ${author?.lastName || ''}`,
		isCurrentUser: true,
		note: comment,
		dissenting,
		action,
		taskKey,
		viewed: new Date(),
	}),
) as TimelineEvent[];

export const PlaygroundLite = ({ ...args }: any) => {
	const [sortOrderDirection, setCurrentSortOrder] = useState('asc' as SortOrder);
	const [displayMode, setDisplayMode] = useState('list' as TimelineMode);
	const [expanded, setExpanded] = useState(false);

	const isHistory: boolean = true;
	const accessTime: number = Date.now();
	const events: TimelineEvent[] = [...makeSelectEvents].reverse();

	const onSortOrder = useCallback(() => {
		setCurrentSortOrder(sortOrderDirection === 'asc' ? 'desc' : 'asc');
	}, [sortOrderDirection]);

	const onDisplayMode = useCallback((mode: TimelineMode) => {
		setDisplayMode(mode);
	}, []);

	const onToggleTimeline = useCallback(() => {
		setExpanded(!expanded);
	}, [expanded]);

	return (
		<div style={{ border: '1px solid var(--epods--color-border-light)' }}>
			{!expanded && (
				<div
					style={{
						height: '250px',
						display: 'flex',
						justifyContent: 'center',
						border: '1px solid var(--epods--color-border-light)',
					}}
				>
					<H3 style={{ marginBottom: 'auto', marginTop: 'auto' }}>This is a Form</H3>
				</div>
			)}
			<Timeline
				isHistory={isHistory}
				events={events}
				accessTime={accessTime}
				sortOrderDirection={sortOrderDirection}
				displayMode={displayMode}
				expanded={expanded}
				onSortOrder={onSortOrder}
				onDisplayMode={onDisplayMode}
				onToggle={onToggleTimeline}
				actionStatusDetails={TaskKeys}
			/>
		</div>
	);
};
