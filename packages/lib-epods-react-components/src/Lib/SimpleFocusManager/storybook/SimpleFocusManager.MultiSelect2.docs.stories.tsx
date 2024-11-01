import React, { useState } from 'react';
import { Input } from '../../../Components/Input/index';

import { ArgsTable, PRIMARY_STORY, Primary } from '@storybook/addon-docs';
import { useStyletron } from '../../../Themes/index';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';

import { Badge } from '../../../Components/Badge';
import { Checkbox } from '../../../Components/Checkbox';
import { DropdownButton } from '../../../Components/Dropdown-button';
import { MIcon } from '../../../Components/Icon';
import { useSimpleFocusManager } from '../index';

export default {
	title: 'Navigation/ItemList/Multi Select 2',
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

export const MultiSelect2 = () => {
	const [ddWidth, setDdWidth] = useState('');
	const { handleKeyDown, setupParent } = useSimpleFocusManager({ xaxisarrows: false });
	const dropdownRef = React.useRef<any>();

	const [css] = useStyletron();

	React.useEffect(() => {
		setDdWidth(dropdownRef?.current?.clientWidth + 'px');
	}, [dropdownRef]);

	const items = [
		{
			id: '0.1',
			label: 'Item 001',
			checked: true,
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
			checked: true,
		},
		{
			id: '0.3',
			label: 'Item 003',
			checked: true,
		},
		{
			id: '0.4',
			label: 'Item 004',
			disabled: true,
			checked: true,
		},
		{
			id: '0.5',
			label: 'Item 005',
			icon: 'apps',
			checked: true,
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
			checked: true,
		},
	];

	const [checkedItems, setCheckedItems] = useState(items);
	const getChecked = () => {
		const checked = checkedItems.map(({ checked }) => checked);
		return checked.filter(Boolean).length;
	};
	const [itemsCount, setItemCount] = useState(getChecked());

	const handleUpdate = (id: string) => {
		const item: any = checkedItems.find((item) => item.id === id);
		item.checked = !item.checked;

		setCheckedItems([...checkedItems]);
		setItemCount(getChecked());
	};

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
							{checkedItems.map((item, index) => {
								return (
									<div key={index}>
										<Checkbox
											aria-label="Checkbox label"
											data-attr="custom attr"
											className={`test-class mb-xs`}
											id={`test-id-${index}`}
											name={`test-name-${index}`}
											checked={item.checked}
											onChange={() => {
												handleUpdate(item.id);
											}}
											isListItem
											overrides={{
												Input: {
													props: {
														onKeyDown: (e) => handleKeyDown(e, index, checkedItems.length),
														'data-kb-key': index,
													},
												},
											}}
										>
											{item.label}
										</Checkbox>
									</div>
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
						<Badge>{itemsCount}</Badge>
					</div>
				</DropdownButton>
			</div>
		</div>
	);
};
