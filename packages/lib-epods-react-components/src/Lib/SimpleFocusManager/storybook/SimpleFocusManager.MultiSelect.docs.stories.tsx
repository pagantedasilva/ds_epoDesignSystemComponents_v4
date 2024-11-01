import React, { useState } from 'react';
import { Input } from '../../../Components/Input/index';

import { ArgsTable, PRIMARY_STORY, Primary } from '@storybook/addon-docs';
import { useStyletron } from '../../../Themes/index';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';

import { Badge } from '../../../Components/Badge';
import { DropdownButton } from '../../../Components/Dropdown-button';
import { MIcon } from '../../../Components/Icon';
import { useSimpleFocusManager } from '../index';
import { Item } from '../../../Components/ItemList/components/Item';
import { useSelectHandler } from '../../../Components/ItemList/components/Utils';

export default {
	title: 'Navigation/ItemList/Multi Select',
	component: Input,
	argTypes: {},
	args: {
		story: 'prod',
	},
	parameters: {
		experimental: true,
		...Decorator(Primary, ArgsTable, PRIMARY_STORY, [], {}, {}),
	},
};

export const MultiSelect = () => {
	const [ddWidth, setDdWidth] = useState('');
	const { handleKeyDown, setupParent } = useSimpleFocusManager({ xaxisarrows: false });
	const { selectedOption, setSelectedOption, onClickHandler } = useSelectHandler({ isMulti: true });
	const dropdownRef = React.useRef<any>();

	const [css] = useStyletron();

	React.useEffect(() => {
		setDdWidth(dropdownRef?.current?.clientWidth + 'px');
	}, [dropdownRef]);

	const items = [
		{
			id: '0.1',
			label: 'Item 001',
		},
		{
			id: '0.2',
			label: 'Item 002',
			actions: [
				{
					icon: 'apps',
					onClick: (e) => {
						alert('action 0.2a');
					},
				},
				{
					icon: 'home',
					onClick: (e) => {
						alert('action 0.2b');
					},
				},
			],
		},
		{
			id: '0.3',
			label: 'Item 003',
		},
		{
			id: '0.4',
			label: 'Item 004',
			disabled: true,
		},
		{
			id: '0.5',
			label: 'Item 005',
			icon: 'apps',
		},
		{
			id: '0.6',
			label: (
				<>
					<h5 className="m-0">Item 006</h5>
					<small>Detail info</small>
				</>
			),
			icon: 'home',
		},
	];

	return (
		<div className={css({ width: '300px' })}>
			<div ref={dropdownRef}>
				<DropdownButton
					className="w-100"
					buttonClassName="w-100 justify-content-between"
					icon={false}
					theme="input"
					nestedComponent={
						<div className="p-s" {...setupParent()} style={{ width: ddWidth }}>
							{items.map((item, index) => {
								return (
									<Item
										key={item.id}
										id={item.id}
										label={item.label}
										actions={item.actions}
										disabled={item.disabled}
										icon={item.icon}
										selected={selectedOption.find((s) => s == item.id)}
										mainButtonProps={{
											onClick: () => {
												onClickHandler(item.id);
											},
											onKeyDown: (e) => {
												handleKeyDown(e, index, items.length);
											},
											'data-kb-key': index,
										}}
									/>
								);
							})}
						</div>
					}
				>
					<div className="d-flex align-items-center justify-content-between w-100">
						<div className="d-flex align-items-center">
							<MIcon icon="filter_funnel" size="small" />
							<span className="text-muted">Select items ...</span>
						</div>
						<Badge>{selectedOption.length}</Badge>
					</div>
				</DropdownButton>
			</div>
		</div>
	);
};
