import React from 'react';
import { styled } from 'styletron-react';
import { Collapsed } from '../../../Icons/Collapsed';
import { Expand } from '../../../Icons/Expand';
import { Button } from '../../Button';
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
				<Button shape="first" iconBefore="list"></Button>
				<Button shape="last" iconBefore="grid_on"></Button>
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
				<Button shape="first" iconBefore="sort"></Button>
				<Button shape="last" iconBefore="sort_down"></Button>
			</ButtonGroup>

			{/* <Tooltip content="Toggle" placement="top"> */}
			<Button
				theme="toggle"
				aria-label="Toggle previous actions"
				data-qa="timeline-toggle"
				onClick={onToggle}
				startEnhancer={isTimelineExpanded ? <Collapsed /> : <Expand />}
			/>
			{/* </Tooltip> */}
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
