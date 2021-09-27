import React, { useRef } from 'react';

import '@epo/css-framework/lib/index.min.css';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { flattenTree, LabelCheckBox, LabelArrow, TreeItem, TreeItemElement, LabelIcon } from '../';
import { TreeView } from '../TreeView';
import { MIcon } from '../../Icon';
import { Card } from '../../Card';
import { Button } from '../../Button';
import { StatefulPopover } from '../../Popover';
import { Badge } from '../../Badge';
import { styled, useStyletron } from '../../../Themes';
import { Label, LabelActions, LabelContainer } from '../TreeView/viewTreeItem';

import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
export default {
	title: 'Drupal/Navigation/Treeview',
	component: TreeView,
	argTypes: {
		data: { table: { disable: true } },
		onBlur: { table: { disable: true } },
		onSelect: { table: { disable: true } },
		nodeRenderer: { table: { disable: true } },
		onExpand: { table: { disable: true } },
		multiSelect: { table: { disable: true } },
		propagateSelect: { table: { disable: true } },
		propagateSelectUpwards: { table: { disable: true } },
		propagateCollapse: { table: { disable: true } },
		expandOnKeyboardSelect: { table: { disable: true } },
		togglableSelect: { table: { disable: true } },
		defaultExpandedIds: { table: { disable: true } },
		defaultSelectedIds: { table: { disable: true } },
		defaultDisabledIds: { table: { disable: true } },
		clickAction: { table: { disable: true } },
		// -----------------------------------
		// -----------------------------------
		showChevrons: { table: { category: 'Non-properties' }, type: 'boolean', defaultValue: true },
		showIcons: { table: { category: 'Non-properties' }, type: 'boolean', defaultValue: true },
		showCheckboxes: { table: { category: 'Non-properties' }, type: 'boolean', defaultValue: true },
		showExtraInfo: { table: { category: 'Non-properties' }, type: 'boolean', defaultValue: true },
		// -----------------------------------
		id: { table: { disable: true } },
		inputRef: { table: { disable: true } },
		key: { table: { disable: true } },
		ref: { table: { disable: true } },
		className: { table: { disable: true } },
		'root-ref': { table: { disable: true } },
		'root-role': { table: { disable: true } },
		'root-tabindex': { table: { disable: true } },
		'root-props': { table: { disable: true } },
		name: { table: { disable: true } },
		tabIndex: { table: { disable: true } },
		'input-props': { table: { disable: true } },
	},
	parameters: {
		docs: {
			page: () => (
				<div className="docstable">
					<style>
						{`
						.docblock-argstable-body tr[title*="Hide"] td:first-child span {
							color: #333333;
							text-transform: none;
							font-size: var(--epods--font-size-p);
							font-family: var(--epods--font-secondary-semibold);
							font-weight: 100;
							letter-spacing: 0;
						}
						
						.docblock-argstable-body tr[title*="Hide"] td {
							background: #f7f7f7 !important;
							border-bottom: 0.1rem solid #d9d9d9;
						}
						
						.docblock-argstable-body tr:not([title*="Hide"]) td:first-child span {
							font-weight: 100;
						}
						
						tbody.docblock-argstable-body {
							border-radius: 0 !important;
							box-shadow: 0 0 0 0.1rem var(--epods--color-bluegrey-100) !important;
						}
						
						.sbdocs.sbdocs-preview {
							border: 0.1rem solid var(--epods--color-bluegrey-100) !important;
							box-shadow: none;
							border-radius: 0;
						}
						
						.os-content {
							padding-left: 0.6rem !important;
							background: #f7f7f7;
							border-bottom: 0.1rem solid #d9d9d9;
						}
						
						button[title="Reset controls"] {
    border-radius: 0.4rem;
    height: 3rem;
    margin-top: -0.6rem;
    background: white;
    color: var(--epods--color-bluegrey-500);
}

thead.docblock-argstable-head tr th {
    color: #333 !important;
}

.os-content pre {
    background: #333 !important;
    margin-left: -0.6rem;
}
.os-content button {

							height: 3rem;
							width: 3rem;
							border-radius: 0;
							margin-top: 0.5rem;
							margin-left: 0;

							color: #333;
						}
						
						.sbdocs.sbdocs-preview {
							margin-top: 0;
						}
						.sbdocs.sbdocs-content {max-width: none;width: 99.6%;} .sbdocs.sbdocs-wrapper{padding: 0}  #anchor--drupal-overlays-dialog--info     {position: relative; z-index: 100;} .docstable table tr th:not(:first-child):not(:last-child), .docstable table tr td:not(:first-child):not(:last-child) { display: none }`}
					</style>
					{/* <Title />*/}
					{/* <Subtitle /> */}
					{/* <Description />  */}
					<Primary />
					<ArgsTable story={PRIMARY_STORY} />
					{/* <Stories /> */}
				</div>
			),
		},
	},
};

export const PlaygroundLite = (args: any) => {
	const folder = {
		name: '',
		children: [
			{
				icon: 'folder', name: 'Fruits',
				extra: 'extra',
				children: [
					{ icon: 'bookmark', name: 'Avocados', id: 'Avocados' },
					{ icon: 'bookmark', name: 'Bananas' },
					{ icon: 'bookmark', name: 'Berries' },
					{ icon: 'bookmark', name: 'Oranges' },
					{ icon: 'bookmark', name: 'Pears' },
				],
			},
			{
				icon: 'folder', name: 'Drinks',
				children: [
					{ icon: 'bookmark', name: 'Apple Juice' },
					{ icon: 'bookmark', name: 'Chocolate' },
					{ icon: 'bookmark', name: 'Coffee' },
					{
						icon: 'folder', name: 'Tea',
						children: [
							{ icon: 'bookmark', name: 'Black Tea' },
							{ icon: 'bookmark', name: 'Green Tea' },
							{ icon: 'bookmark', name: 'Red Tea' },
							{ icon: 'bookmark', name: 'Matcha' },
						],
					},
				],
			},
			{
				icon: 'folder', name: 'Vegetables',
				children: [
					{ icon: 'bookmark', name: 'Beets' },
					{ icon: 'bookmark', name: 'Carrots' },
					{ icon: 'bookmark', name: 'Celery' },
					{ icon: 'bookmark', name: 'Lettuce' },
					{ icon: 'bookmark', name: 'Onions' },
				],
			},
		],
	};
	const data = flattenTree(folder);

	const [text, setText] = React.useState('');
	const [selected, setSelected] = React.useState<any>(null);
	const [css, theme] = useStyletron();
	const tifOptions = selected && Array.from(selected).map((value, key) => <p>{data[value as any].name}</p>);
	return (
		<div style={{ background: '#f2f2f2', height: '50rem', display: 'flex' }}>
			<div
				style={{
					width: '35rem',
					padding: '0.2rem',
					margin: '-0.2rem',
					background: '#ffffff',
					boxShadow: '0.3rem 0rem 0.3rem -0.3rem gray',
					height: '100%',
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
					defaultSelectedIds={[2, 3]}
					defaultDisabledIds={[4, 5]}
					onClick={({ ...rest }) => console.log('::- onClick :: ', rest)}
					onFocus={({ ...rest }) => console.log('::- onFocus :: ', rest)}
					onSelect={({ treeState, element, isSelected, ...rest }) => {
						console.log(treeState.selectedIds);
						setSelected(treeState.selectedIds);
					}}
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
									{args.showChevrons && <LabelArrow isOpen={isExpanded} isBranch={isBranch} />}
									{args.showCheckboxes && <LabelCheckBox
										onClick={e => {
											handleSelect(e);
											e.stopPropagation();
										}}
										variant={isHalfSelected ? 'some' : isSelected ? 'all' : 'none'}
									/>}
									{args.showIcons && <LabelIcon icon={element.icon} />}
									<Label>{element.name}</Label>
									{args.showExtraInfo && <LabelActions>
										100{' '}
										<Badge className="ml-s" theme="green">
											1
										</Badge>
									</LabelActions>}
								</LabelContainer>
							</TreeItem>
						);
					}}
				/>
			</div>
			<div className={'p-m ' + css({ display: 'flex', flex: '1' })}>
				{text && (
					<Card icon="attachment" header={text} className={'mr-m ' + css({ flex: '1' })}>
						<p>
							Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
							labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco
							laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in
							voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
							cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
						</p>
					</Card>
				)}
				<Card icon="attachment" header="Seleted items" className={css({ flex: '1' })}>
					{tifOptions}
				</Card>
			</div>
		</div>
	);
};
