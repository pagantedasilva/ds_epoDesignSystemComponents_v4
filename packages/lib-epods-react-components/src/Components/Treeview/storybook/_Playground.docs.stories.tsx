import { ArgsTable, Primary, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import React from 'react';
import { flattenTree, LabelArrow, LabelCheckBox, LabelIcon, TreeItem } from '..';
import { useStyletron } from '../../../Themes';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { Badge } from '../../Badge';
import { Card } from '../../Card';
import { TreeView } from '../index';
import { Label, LabelActions, LabelContainer } from '../viewTreeItem';
import { argTypes } from './config/argTypes';
import { examplesJson, infoDescription } from './config/DocsConfig';

export default {
	title: 'Navigation/Treeview',
	component: TreeView,
	argTypes: argTypes,
	args: {
		story: 'prod',
	},
	parameters: {
		...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
	},
};

export const PlaygroundLite = (args: any) => {
	const folder = {
		name: '',
		children: [
			{
				name: 'Fruits',
				extra: 'extra',
				children: [
					{ name: 'Avocados', id: 'Avocados' },
					{ name: 'Bananas' },
					{ name: 'Berries' },
					{ name: 'Oranges' },
					{ name: 'Pears' },
				],
			},
			{
				name: 'Drinks',
				children: [
					{ name: 'Apple Juice' },
					{ name: 'Chocolate' },
					{ name: 'Coffee' },
					{
						name: 'Tea',
						children: [{ name: 'Black Tea' }, { name: 'Green Tea' }, { name: 'Red Tea' }, { name: 'Matcha' }],
					},
				],
			},
			{
				name: 'Vegetables',
				children: [
					{ name: 'Beets' },
					{ name: 'Carrots' },
					{ name: 'Celery' },
					{ name: 'Lettuce' },
					{ name: 'Onions' },
				],
			},
		],
	};
	
	const singleFolder = {
		name: '',
		children: [
			{
				name: 'Fruits',
				extra: 'extra',
				children: [
					{ name: 'Avocados', id: 'Avocados' },
					{ name: 'Bananas' },
					{ name: 'Berries' },
					{ name: 'Oranges' },
					{ name: 'Pears' },
				],
			},
		],
	};
	const data = flattenTree(folder);
	const dataFlat = flattenTree(singleFolder);
	
	const [text, setText] = React.useState('');
	const [selected, setSelected] = React.useState<any>(null);
	const [css] = useStyletron();
	const tifOptions = selected && Array.from(selected).map((value, key) => <p>{data[value as any].name}</p>);
	return (
		<div style={{ background: 'var(--epods--color-bg-canvas)', height: '500px', display: 'flex' }}>
			<div
				style={{
					width: '350px',
					height: '100%',
					padding: '2px',
					margin: '-2px',
					background: 'var(--epods--color-bg)',
					boxShadow: '3px 0px 3px -3px gray',
					overflowX: 'hidden',
					overflowY: 'auto',
				}}
			>
				<TreeView
					data={data}
					aria-label="Checkbox tree"
					multiSelect
					propagateSelect
					propagateSelectUpwards
					defaultSelectedIds={[]}
					defaultDisabledIds={[]}
					onClick={() => { }}
					onFocus={() => { }}
					onSelect={() => { }}
					onExpand={({ isExpanded, element, ...rest }) => isExpanded && setText(element.name)}
					togglableSelect
					nodeRenderer={({
						element,
						isBranch,
						isExpanded,
						isSelected,
						isDisabled,
						isHalfSelected,
						getNodeProps,
						level,
						handleSelect,
						handleExpand,
						dispatch,
					}) => {
						return (
							<TreeItem
								{...getNodeProps({ onClick: handleExpand })}
								onFocus={() => setText(element.name)}
							>
								<LabelContainer>
									<LabelArrow isOpen={isExpanded} isBranch={isBranch} />
									<LabelCheckBox
										onClick={(event: MouseEvent) => {
											handleSelect(event);
											event.stopPropagation();
										}}
										variant={isHalfSelected ? 'some' : isSelected ? 'all' : 'none'}
									/>
									<LabelIcon icon="home" />
									<Label>{element.name}</Label>
									<LabelActions>
										100{' '}
										<Badge className="ml-s" theme="green">
											1
										</Badge>
									</LabelActions>
								</LabelContainer>
							</TreeItem>
						);
					}}
				/>
			</div>
		</div>
	);
};
