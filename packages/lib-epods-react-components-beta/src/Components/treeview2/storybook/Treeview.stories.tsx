import React, { useRef } from 'react';

import '@epo/css-framework-alpha/lib/index.min.css';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { TreeView, flattenTree, LabelCheckBox, LabelArrow, TreeItem, TreeItemElement, LabelIcon } from '../';
import { MIcon } from '../../Icon';
import { Button } from '../../Button';
import { styled, useStyletron } from '../../../Themes';
import { Label } from '../TreeView/viewTreeItem';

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

export const BasicTreeView = ({ ...args }: any) => {
	return (
		<TreeView
			data={data}
			className="basic"
			aria-label="basic example tree"
			nodeRenderer={({ element, getNodeProps, level, handleSelect }) => (
				<TreeItem {...getNodeProps()}>{element.name}</TreeItem>
			)}
		/>
	);
};

export function DirectoryTreeView() {
	return (
		<div>
			<div className="directory">
				<TreeView
					data={data}
					onSelect={({ ...rest }) => console.log('onSelect', rest)}
					aria-label="directory tree"
					// onBlur={({ treeState, dispatch }) => {
					// 	dispatch({
					// 		type: 'DESELECT',
					// 		id: Array.from(treeState.selectedIds)[0],
					// 	});
					// }}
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
						<TreeItem {...getNodeProps()}>
							<LabelArrow isOpen={isExpanded} isBranch={isBranch} />
							{isBranch ? (
								<MIcon icon={'folder'} color="#5E7C8F" className="mr-s" />
							) : (
								<MIcon icon={'insert_drive_file'} color="#5E7C8F" className="mr-s" />
							)}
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
					onFocus={({ ...rest }) => console.log('::- onFocus :: ', rest)}
					onClick={({ ...rest }) => console.log('::- onClick :: ', rest)}
					onSelect={({ ...rest }) => console.log('::- onSelect :: ', rest)}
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
							<TreeItem {...getNodeProps({ onClick: handleExpand })}>
								<div
									style={{
										flexGrow: 1,
										display: 'flex',
										alignItems: 'center',
									}}
								>
									<LabelArrow isOpen={isExpanded} isBranch={isBranch} />
									<LabelCheckBox
										onClick={e => {
											handleSelect(e);
											e.stopPropagation();
										}}
										variant={isHalfSelected ? 'some' : isSelected ? 'all' : 'none'}
									/>
									<LabelIcon icon="home" />
									<Label>{element.name}</Label>
								</div>
								<Button
									theme="tertiary"
									onClick={() =>
										dispatch({
											type: isDisabled ? 'ENABLE' : 'DISABLE',
											id: element.id,
										})
									}
								>
									{isDisabled ? 'Enable' : 'Disable'}
								</Button>
							</TreeItem>
						);
					}}
				/>
			</div>
		</div>
	);
};
