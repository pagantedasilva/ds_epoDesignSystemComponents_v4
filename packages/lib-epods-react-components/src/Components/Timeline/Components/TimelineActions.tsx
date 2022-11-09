import React from 'react';
import { styled } from 'styletron-react';
import { Collapsed } from '../../../Icons/Collapsed';
import { Expand } from '../../../Icons/Expand';
import { TButton } from '../../Button';
import { ButtonGroup } from '../../Button-group';
import { TimelineActions } from '../types';

const LIST = 'list';
const GRID = 'grid';

function ActionBar({
	className,
	onChange,
	mode,
	onSortOrder,
	onToggle,
	sortOrderDirection,
	isTimelineExpanded,
}: TimelineActions) {
	const [selectedMode, setSelectedMode] = React.useState<any>(0);
	const [selectedSort, setSelectedSort] = React.useState<any>(0);

	const onClickHandle = (_event: MouseEvent, index: number) => {
		setSelectedMode(index);
	};

	return (
		<div className={className}>
			<ButtonGroup
				theme="toggle"
				className="mr-m"
				onClick={(_, selected) => {
					// onClick is fired twice, second time being undefined
					if (typeof selected === 'number') {
						setSelectedMode(selected);

						if (selected === 0) {
							onChange(LIST);
						} else {
							onChange(GRID);
						}
					}
				}}
				selected={selectedMode}
			>
				<TButton
					shape="first"
					iconBefore="list"
					data-qa="display-list"
					aria-label="Display list"
					tooltip={{
						content: 'Display list',
						placement: 'bottom',
					}}
				></TButton>
				<TButton
					shape="last"
					iconBefore="grid_on"
					data-qa="display-grid"
					aria-label="Display grid"
					tooltip={{
						content: 'Display grid',
						placement: 'bottom',
					}}
				></TButton>
			</ButtonGroup>

			<ButtonGroup
				theme="toggle"
				className="mr-m"
				onClick={(_, selected) => {
					// onClick is fired twice, second time being undefined
					if (typeof selected === 'number') {
						setSelectedSort(selected);
						onSortOrder();
					}
				}}
				selected={selectedSort}
			>
				<TButton
					shape="first"
					iconBefore="sort"
					aria-label="Sort Ascending"
					data-qa="sort-asc"
					tooltip={{
						content: 'Sort Ascending',
						placement: 'bottom',
					}}
				></TButton>
				<TButton
					shape="last"
					iconBefore="sort_down"
					data-qa="sort-desc"
					aria-label="Sort Descending"
					tooltip={{
						content: 'Sort Descending',
						placement: 'bottom',
					}}
				></TButton>
			</ButtonGroup>

			<TButton
				theme="toggle"
				aria-label="Toggle previous actions"
				data-qa="timeline-toggle"
				onClick={onToggle}
				tooltip={{
					content: 'Toggle screen',
					placement: 'bottom',
				}}
				startEnhancer={isTimelineExpanded ? <Collapsed /> : <Expand />}
			/>
		</div>
	);
}

export default styled(ActionBar, {
	display: 'flex',
	marginLeft: 'auto',
	alignItems: 'center',

	'& > *': {
		marginLeft: '4px',
	},
});
