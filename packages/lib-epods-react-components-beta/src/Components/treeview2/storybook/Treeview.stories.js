import React, { FormEvent } from 'react';
import '@epo/css-framework-alpha/lib/index.min.css';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { TreeView, flattenTree, CheckBoxIcon, ArrowIcon, TreeItem, TreeItemElement } from '../';
import { MIcon } from '../../Icon';
import { Checkbox } from '../../Checkbox';
import { styled, useStyletron } from '../../../Themes';

export default {
	title: 'Overlays/TreeView2',
	component: TreeView,
	argTypes: {
		...getStorybookBaseTableConfig,
		'aria-attr': { table: { category: 'Root item properties' } },
	},
	parameters: {
		docs: {
			source: {
				// type: 'code' // It shows all code of story not only the button definition
			},
			description: {
				component: '',
			},
		},
	},
};

const folder = {
	name: '',
	children: [
		{
			name: 'Fruits',
			children: [
				{ name: 'Avocados' },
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
const data = flattenTree(folder);

export const BasicTreeView = ({ ...args }) => (
	<TreeView
		data={data}
		className="basic"
		aria-label="basic example tree"
		nodeRenderer={({ element, getNodeProps, level, handleSelect }) => (
			<TreeItem {...getNodeProps()}>{element.name}</TreeItem>
		)}
	/>
);

export function DirectoryTreeView() {
	return (
		<div>
			<div className="directory">
				<TreeView
					data={data}
					onSelect={({ ...rest }) => console.log('onSelect', rest)}
					aria-label="directory tree"
					onBlur={({ treeState, dispatch }) => {
						dispatch({
							type: 'DESELECT',
							id: Array.from(treeState.selectedIds)[0],
						});
					}}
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
					}) => (
						<TreeItem {...getNodeProps()} isDisabled={isDisabled}>
							{isBranch && <ArrowIcon isOpen={isExpanded} />}
							{isBranch ? (
								<MIcon icon={'folder'} color="#5E7C8F" className="mr-s" />
							) : (
								<MIcon icon={'insert_drive_file'} color="#5E7C8F" className="mr-s" />
							)}
							<CheckBoxIcon
								onClick={e => {
									handleSelect(e);
									e.stopPropagation();
								}}
								variant={isHalfSelected ? 'some' : isSelected ? 'all' : 'none'}
							/>
							<div
								style={{
									flexGrow: 1,
									display: 'flex',
									alignItems: 'center',
								}}
							>
								{element.name}
							</div>
							<div>
								<button
									onClick={e => {
										e.stopPropagation();
										return dispatch({
											type: isDisabled ? 'ENABLE' : 'DISABLE',
											id: element.id,
										});
									}}
								>
									{isDisabled ? 'Enable' : 'Disable'}
								</button>
							</div>
						</TreeItem>
					)}
				/>
			</div>
		</div>
	);
}

export const Info = ({ ...args }) => {
	const [css, theme] = useStyletron();
	return (
		<div>
			<div className="checkbox">
				<TreeView
					data={data}
					aria-label="Checkbox tree"
					multiSelect
					propagateSelect
					propagateSelectUpwards
					//defaultDisabledIds={[1, 5]}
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
							<div
								style={{
									display: 'flex',
									alignItems: 'center',
									justifyContent: 'space-between',
									backgroundColor: isSelected ? '#E3F2FD' : 'white',
									':hover': {
										backgroundColor: '#ECEFF1',
									},
								}}
							>
								<div
									{...getNodeProps({ onClick: handleExpand })}
									style={{
										// marginLeft: 40 * (level - 1),
										opacity: isDisabled ? 0.5 : 1,
										flexGrow: '1',
										display: 'flex',
										alignItems: 'center',
										padding: '14px 18px',
									}}
								>
									{isBranch && <ArrowIcon isOpen={isExpanded} />}
									<CheckBoxIcon
										onClick={e => {
											handleSelect(e);
											e.stopPropagation();
										}}
										variant={isHalfSelected ? 'some' : isSelected ? 'all' : 'none'}
									/>
									<MIcon icon="home" color="#5E7C8F" />
									<span className={'name ml-xs ' + css({ lineHeight: '24px' })}>{element.name}</span>
								</div>
								<button
									onClick={() =>
										dispatch({
											type: isDisabled ? 'ENABLE' : 'DISABLE',
											id: element.id,
										})
									}
								>
									{isDisabled ? 'Enable' : 'Disable'}
								</button>
							</div>
						);
					}}
				/>
			</div>
		</div>
	);
};
