import React, { useState } from 'react';
import { Input } from '../../../Components/Input/index';

import { ArgsTable, PRIMARY_STORY, Primary } from '@storybook/addon-docs';
import { Button } from '../../../Components/Button/index';
import { Popover } from '../../../Components/Popover/index';
import { useStyletron } from '../../../Themes/index';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';

import { useSimpleFocusManager } from '../index';
import { mergeOverrides } from 'baseui';
import { popoverOverrides } from '../../../Components/Dropdown-button/overrides';
import { ItemWrapper, MainButtonOption } from '../../../Components/ItemList/DeclarativeView';
import { focusRingNoGap } from '../../../Themes/base/focusRing';

export default {
	title: 'Utils/SimpleFocusManager (experimental)/Search List',
	component: Input,
	argTypes: {},
	args: {
		story: 'prod',
	},
	parameters: {
		...Decorator(Primary, ArgsTable, PRIMARY_STORY, [], {}, {}),
	},
};

const items = [
	{ id: '1', label: 'Item One', icon: 'mode_edit', selected: true },
	{ id: '2', label: 'Item Two', icon: 'search', disabled: true },
	{
		id: '4',
		label: 'Item Four',
		icon: 'mode_edit',
		customLayout: (
			<div>
				<div>
					<b>Title</b>
				</div>
				<div>
					<small>Custom layout</small>
				</div>
			</div>
		),
	},
	{
		id: '5',
		label: 'Item Five',
		icon: false,
		actions: (
			<div className="ml-s mr-xs pl-s border-left border-light">
				<Button className="mr-xs" size="mini" theme="tertiary" focusInset>
					A
				</Button>
				<Button size="mini" theme="tertiary" focusInset>
					B
				</Button>
			</div>
		),
	},
	{
		id: '6',
		label: 'Item Six',
		icon: false,
		selected: true,
		actionsOnSelected: true,
		actions: (
			<div className="ml-s mr-xs pl-s border-left border-light">
				<Button className="mr-xs" size="mini" theme="tertiary" focusInset>
					A
				</Button>
				<Button size="mini" theme="tertiary" focusInset>
					B
				</Button>
			</div>
		),
	},
];

const Item = ({ item, mainButtonProps, index, parent, ...rest }) => {
	const { handleKeyDown, setupParent, focusFirst } = useSimpleFocusManager({
		inputControler: false,
		listManagement: false,
		quickNextAndPrevious: true,
		//nested: { index, parent } // TEST DO NOT REMOVE for managing the parent of the parent
	});

	const handleKeyDownItem = (e) => {
		if (e.keyCode === 38 || e.keyCode === 40) {
			e.stopPropagation();
			e.preventDefault();
			focusFirst();
		}
	};

	return (
		<div {...setupParent()}>
			<ItemWrapper
				key={item.id}
				{...item}
				{...rest}
				onKeyDown={(e) => {
					handleKeyDown(e);
				}}
				className="d-flex align-items-center"
			>
				<MainButtonOption disabled={item.disabled} {...mainButtonProps}>
					{item.label}
				</MainButtonOption>
				<div
					className="ml-s mr-xs pl-s border-left border-light d-flex"
					onClick={(e) => {
						e.stopPropagation();
					}}
				>
					<Button size="mini" theme="tertiary" focusInset className="mr-xs" onKeyDown={handleKeyDownItem}>
						A
					</Button>
					<Button size="mini" theme="tertiary" focusInset className="mr-xs" onKeyDown={handleKeyDownItem}>
						B
					</Button>
				</div>
			</ItemWrapper>
		</div>
	);
};

const useSelectHandler = () => {
	const [selectedOption, setSelectedOption] = useState<string[]>([]);

	const onClickHandler = (item) => {
		setSelectedOption([item.id]);
	};

	return {
		selectedOption,
		setSelectedOption,
		onClickHandler,
	};
};

export const SearchList = () => {
	const [isOpen, setOpen] = useState(false);
	const [value, setValue] = useState('');
	const { handleKeyDown, focusFirst, focusNext, focusPrevious, setupParent, itemFlag, parentRef, inputRef } =
		useSimpleFocusManager({ xaxisarrows: false });
	const { selectedOption, setSelectedOption, onClickHandler } = useSelectHandler();

	const [css] = useStyletron();

	const handleOnChange = (e) => {
		setValue(e.target.value);
	};

	return (
		<div
			className="d-flex align-items-stretch p-relative"
			style={{
				width: '250px',
			}}
		>
			<Popover
				inverted
				showArrow={false}
				onClickOutside={() => {
					setOpen(false);
					setValue('');
				}}
				onEsc={() => {
					setOpen(false);
					setValue('');
				}}
				placement="bottomLeft"
				overrides={mergeOverrides(
					popoverOverrides as any,
					{
						Body: {
							props: {
								className: css({
									minWidth:
										!inputRef || !inputRef.current ? '300px' : inputRef.current.offsetWidth + 'px',
								}),
							},
						},
					} as any,
				)}
				content={
					<div className="p-s" {...setupParent()}>
						{items.map((item, index) => {
							return (
								<Item
									key={item.id}
									item={item}
									onClick={() => onClickHandler(item)}
									selected={selectedOption.find((s) => s == item.id)}
									index={index} // for managing the parent of the parent
									parent={parentRef} // for managing the parent of the parent
									mainButtonProps={{
										onKeyDown: (e) => {
											handleKeyDown(e, index, items.length, inputRef.current.children[0]);
										},
										'data-kb-key': index,
									}}
								/>
							);
						})}
					</div>
				}
				isOpen={isOpen}
			>
				<Input
					value={value}
					placeholder="Search"
					aria-label="Real label"
					onFocus={() => setOpen(true)}
					clearable
					disableClearTooltip
					onChange={handleOnChange}
					className={
						isOpen
							? css({
									...focusRingNoGap,
							  })
							: ''
					}
					overrides={{
						InputContainer: {
							props: {
								ref: inputRef,
								onKeyDown: (e) => {
									if (e.keyCode === 40) {
										e.preventDefault();
										focusFirst();
									}
								},
							},
						},
					}}
				/>
			</Popover>
		</div>
	);
};
