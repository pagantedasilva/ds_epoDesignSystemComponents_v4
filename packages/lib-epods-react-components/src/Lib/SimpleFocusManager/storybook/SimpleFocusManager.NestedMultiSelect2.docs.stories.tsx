import React, { useState } from 'react';
import { Input } from '../../../Components/Input/index';

import { ArgsTable, PRIMARY_STORY, Primary } from '@storybook/addon-docs';
import { useStyletron } from '../../../Themes/index';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';

import { Badge } from '../../../Components/Badge';
import { Button } from '../../../Components/Button';
import { Checkbox } from '../../../Components/Checkbox';
import { DropdownButton } from '../../../Components/Dropdown-button';
import { MIcon } from '../../../Components/Icon';
import { splitButtonStyle } from '../../../Components/ItemList/styles';
import { Popover } from '../../../Components/Popover';
import { useSimpleFocusManager } from '../index';
import { Item } from '../../../Components/ItemList/components/Item';

export default {
	title: 'Navigation/ItemList/Nested Multi Select 2',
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

export const NestedMultiSelect2 = () => {
	const [ddWidth, setDdWidth] = useState('');
	const { handleKeyDown, setupParent } = useSimpleFocusManager({ xaxisarrows: false });
	const { handleKeyDown: handleKeyDownB, setupParent: setupParentB } = useSimpleFocusManager({
		xaxisarrows: false,
		itemFlag: 'data-kb-key2',
		listManagement: true,
		quickNextAndPrevious: false,
	});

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
			isIndeterminate: true,
			subitems: [
				{
					id: '0.4.1.1',
					label: 'Subitem 101',
					checked: false,
				},
				{
					id: '0.4.1.2',
					label: 'Subitem 102',
					checked: true,
				},
			],
			checked: false,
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
			checked: false,
		},
		{
			id: '0.5',
			label: 'Item 005',
			icon: 'apps',
			checked: false,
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

	const [isPopoverOpen, setIsPopoverOpen] = useState(false);

	const [checkedItems, setCheckedItems] = useState<any>(items);
	const getChecked = () => {
		const checked = checkedItems.map(({ checked }) => checked);
		return checked.filter(Boolean).length;
	};
	const [itemsCount, setItemCount] = useState(getChecked());
	const splitSubitemsRef = React.useRef<any>(null);

	const isAllSubitemsChecked = (subitems) => {
		let allchecked = true;
		let somechecked = false;
		subitems.forEach((element) => {
			if (element.checked) {
				somechecked = true;
			}
			if (element.checked && allchecked) {
				allchecked = true;
			} else {
				allchecked = false;
			}
		});
		return { checked: allchecked, indeterminate: somechecked };
	};

	const handleUpdate = (id: string, parentIndex: any = null) => {
		if (parentIndex) {
			const subitems = checkedItems[parentIndex] && checkedItems[parentIndex].subitems;
			const item: any = subitems && subitems.find((item) => item.id === id);
			item.checked = !item.checked;

			checkedItems[parentIndex].checked = isAllSubitemsChecked(subitems).checked;
			checkedItems[parentIndex].isIndeterminate = isAllSubitemsChecked(subitems).indeterminate;

			setCheckedItems([...checkedItems]);
			setItemCount(getChecked());
		} else {
			const item: any = checkedItems.find((item) => item.id === id);
			item.checked = !item.checked;

			if (item.subitems) {
				if (item.checked) {
					item.subitems.map((el) => {
						el.checked = true;
					});
					item.isIndeterminate = false;
				} else {
					item.subitems.map((el) => {
						el.checked = false;
					});
					item.isIndeterminate = false;
				}
			}

			setCheckedItems([...checkedItems]);
			setItemCount(getChecked());
		}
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
						<div className="pt-xs" {...setupParent()} style={{ width: ddWidth }}>
							{checkedItems.map((item: any, index) => {
								return (
									<Item
										key={item.id}
										id={item.id}
										label={item.label}
										customItem={
											<Checkbox
												aria-label="Checkbox label"
												data-attr="custom attr"
												className={`test-class mb-xs ml-s flex-grow-1`}
												id={`test-id-${index}`}
												name={`test-name-${index}`}
												checked={item.checked}
												isIndeterminate={item.isIndeterminate}
												onChange={() => {
													handleUpdate(item.id);
												}}
												overrides={{
													Input: {
														props: {
															onKeyDown: (e) => {
																handleKeyDown(e, index, checkedItems.length);
															},
															'data-kb-key': index,
														},
													},
													Label: {
														style: {
															width: '100%',
														},
													},
												}}
											>
												<div className="d-flex align-items-center justify-content-between">
													<div>{item.label}</div>
												</div>
											</Checkbox>
										}
										customActions={
											<>
												{item.subitems && (
													<div {...setupParentB()}>
														<Popover
															inverted
															mountNode={splitSubitemsRef.current}
															autoFocus
															focusLock
															renderAll
															ignoreBoundary
															isOpen={isPopoverOpen}
															onEsc={() => {
																setIsPopoverOpen(false);
															}}
															onClick={(e) => {
																setIsPopoverOpen((prev) => {
																	return !prev;
																});
															}}
															onClickOutside={() => {
																setIsPopoverOpen(false);
															}}
															content={
																<>
																	{item.subitems.map((subitem, idx) => {
																		return (
																			<div key={idx}>
																				<Checkbox
																					aria-label="Checkbox label"
																					data-attr="custom attr"
																					className={`test-class mb-xs`}
																					id={`test-id-${idx}`}
																					name={`test-name-${idx}`}
																					checked={subitem.checked}
																					onChange={() => {
																						handleUpdate(subitem.id, index);
																					}}
																					isListItem
																					overrides={{
																						Input: {
																							props: {
																								onKeyDown: (e) => {
																									handleKeyDownB(
																										e,
																										idx,
																										checkedItems.length,
																									);
																								},
																								'data-kb-key2': idx,
																							},
																						},
																						Label: {
																							style: {
																								width: '100%',
																							},
																						},
																					}}
																				>
																					<div>{subitem.label}</div>
																				</Checkbox>
																			</div>
																		);
																	})}
																</>
															}
														>
															<Button
																aria-label="Open submenu"
																aria-expanded={isPopoverOpen ? 'true' : 'false'}
																aria-haspopup="true"
																size="mini"
																theme="tertiary-phantom"
																iconBefore="navigate_next"
																isSelected={isPopoverOpen}
																overrides={{
																	BaseButton: {
																		style: splitButtonStyle,
																	},
																}}
															/>
														</Popover>
														<span ref={splitSubitemsRef}></span>
													</div>
												)}
											</>
										}
									/>
								);
							})}
						</div>
					}
				>
					<div className="d-flex align-items-center justify-content-between w-100">
						<div className="d-flex align-items-center">
							<MIcon icon="filter_funnel" size="small" />
							<span className="text-muted text-regular">Select items ...</span>
						</div>
						<Badge>{itemsCount}</Badge>
					</div>
				</DropdownButton>
			</div>
		</div>
	);
};
