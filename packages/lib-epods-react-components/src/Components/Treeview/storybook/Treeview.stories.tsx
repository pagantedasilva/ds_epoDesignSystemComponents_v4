import React, { useRef } from 'react';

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

export default {
	title: 'Overlays/TreeView',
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
const data = flattenTree(folder);

export function BasicTreeview() {
	const [text, setText] = React.useState('');
	const [css, theme] = useStyletron();
	return (
		<div style={{ background: 'var(--epods--color-bg-canvas)', height: '50rem', display: 'flex' }}>
			<div
				style={{
					width: '35rem',
					padding: '0.2rem',
					margin: '-0.2rem',
					background: 'var(--epods--color-bg)',
					boxShadow: '0.3rem 0rem 0.3rem -0.3rem gray',
					height: '100%',
					overflowX: 'hidden',
					overflowY: 'auto',
				}}
			>
				<TreeView
					data={data}
					className="basic"
					aria-label="basic example tree"
					onSelect={({ treeState, element, isSelected, ...rest }) => {
						isSelected && setText(element.name);
					}}
					nodeRenderer={({ element, getNodeProps, isExpanded, isBranch }) => (
						<TreeItem {...getNodeProps()}>
							<LabelContainer>
								<LabelArrow isOpen={isExpanded} isBranch={isBranch} />
								<Label>{element.name}</Label>
								<LabelActions>
									100{' '}
									<Badge className="ml-s" theme="green">
										1
									</Badge>
								</LabelActions>
							</LabelContainer>
						</TreeItem>
					)}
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
			</div>
		</div>
	);
}

export function DirectoryTreeView() {
	const [text, setText] = React.useState('');
	const [css, theme] = useStyletron();
	return (
		<div style={{ background: 'var(--epods--color-bg-canvas)', height: '50rem', display: 'flex' }}>
			<div
				style={{
					width: '35rem',
					padding: '0.2rem',
					margin: '-0.2rem',
					background: 'var(--epods--color-bg)',
					boxShadow: '0.3rem 0rem 0.3rem -0.3rem gray',
					height: '100%',
					overflowX: 'hidden',
					overflowY: 'auto',
				}}
			>
				<TreeView
					data={data}
					aria-label="directory tree"
					onSelect={({ treeState, element, isSelected, ...rest }) => {
						isSelected && setText(element.name);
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
						<TreeItem {...getNodeProps()}>
							<LabelContainer>
								<LabelArrow isOpen={isExpanded} isBranch={isBranch} />
								<LabelIcon icon={isBranch ? 'folder' : 'insert_drive_file'} />
								<Label>{element.name}</Label>
								<LabelActions>
									<Button
										theme="tertiary"
										size="compact"
										onClick={(e: any) => {
											e.stopPropagation();
											dispatch({
												type: isDisabled ? 'ENABLE' : 'DISABLE',
												id: element.id,
											});
										}}
									>
										{isDisabled ? 'Enable' : 'Disable'}
									</Button>
								</LabelActions>
							</LabelContainer>
						</TreeItem>
					)}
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
			</div>
		</div>
	);
}

export function Multiselect() {
	const [text, setText] = React.useState('');
	const [selected, setSelected] = React.useState<any>(null);
	const [css, theme] = useStyletron();
	const tifOptions = selected && Array.from(selected).map((value, key) => <p>{data[value as any].name}</p>);
	return (
		<div style={{ background: 'var(--epods--color-bg-canvas)', height: '50rem', display: 'flex' }}>
			<div
				style={{
					width: '35rem',
					padding: '0.2rem',
					margin: '-0.2rem',
					background: 'var(--epods--color-bg)',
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
					//defaultDisabledIds={[1, 5]}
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
								//{...getNodeProps({ onClick: handleExpand })}
								{...getNodeProps({ onClick: handleSelect })}
								//onFocus={() => setText(element.name)}
							>
								<LabelContainer>
									<LabelArrow isOpen={isExpanded} isBranch={isBranch} onClick={handleExpand} />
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
										<Button
											theme="tertiary"
											size="compact"
											onClick={(e: any) => {
												e.stopPropagation();
												dispatch({
													type: isDisabled ? 'ENABLE' : 'DISABLE',
													id: element.id,
												});
											}}
										>
											{isDisabled ? 'Enable' : 'Disable'}
										</Button>
									</LabelActions>
								</LabelContainer>
							</TreeItem>
						);
					}}
				/>
			</div>
			<div className={'p-m ' + css({ display: 'flex', flex: '1' })}>
				{/* <Card className={'mr-m ' + css({ flex: '1' })}>
					<h1>{text}</h1>
				</Card> */}
				<Card icon="attachment" header="Seleted items" className={css({ flex: '1' })}>
					<div
						className={css({
							columnCount: 3,
							columnGap: '4rem',
							columnRule: '0.1rem solid lightgrey',
							columnFill: 'auto',
							height: '100%',
						})}
					>
						{tifOptions}
					</div>
				</Card>
			</div>
		</div>
	);
}

export function Multiselect2() {
	const [text, setText] = React.useState('');
	const [selected, setSelected] = React.useState<any>(null);
	const [css, theme] = useStyletron();
	const tifOptions = selected && Array.from(selected).map((value, key) => <p>{data[value as any].name}</p>);
	return (
		<div style={{ background: 'var(--epods--color-bg-canvas)', height: '50rem', display: 'flex' }}>
			<div
				style={{
					width: '35rem',
					padding: '0.2rem',
					margin: '-0.2rem',
					background: 'var(--epods--color-bg)',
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
					defaultDisabledIds={[4, 5]}
					onClick={({ ...rest }) => console.log('::- onClick :: ', rest)}
					onFocus={({ ...rest }) => console.log('::- onFocus :: ', rest)}
					onSelect={({ treeState, element, isSelected, ...rest }) => {
						console.log(treeState.selectedIds);
						setSelected(treeState.selectedIds);
					}}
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
										<StatefulPopover
											placement="right"
											triggerType="hover"
											ignoreBoundary
											content={<span>Edit details</span>}
										>
											<span>
												<Button
													size="compact"
													theme="secondary"
													iconBefore="mode_edit"
													onClick={() => setText(element.name)}
												/>
											</span>
										</StatefulPopover>
									</LabelActions>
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
}

export function Multiselect3() {
	const [text, setText] = React.useState('');
	const [selected, setSelected] = React.useState<any>(null);
	const [css, theme] = useStyletron();
	const tifOptions = selected && Array.from(selected).map((value, key) => <p>{data[value as any].name}</p>);
	return (
		<div style={{ background: 'var(--epods--color-bg-canvas)', height: '50rem', display: 'flex' }}>
			<div
				style={{
					width: '35rem',
					padding: '0.2rem',
					margin: '-0.2rem',
					background: 'var(--epods--color-bg)',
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
}
