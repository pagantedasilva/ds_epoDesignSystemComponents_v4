import React, { useCallback, useState } from 'react';
import { Input } from '../../../Components/Input/index';

import { ArgsTable, PRIMARY_STORY, Primary } from '@storybook/addon-docs/blocks';
import { Button } from '../../../Components/Button/index';
import { Popover } from '../../../Components/Popover/index';
import { useStyletron } from '../../../Themes/index';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';

import { DialogFooter } from '../../../Components/Dialog/index';
import { useSimpleFocusManager } from '../../../Lib/SimpleFocusManager/index';
import itemsList from './testData.json';
import { ButtonGroup } from '../../../Components/Button-group/index';
//import { Item } from '../../../Components/ItemList/index';
import { popoverOverrides } from '../../../Components/Dropdown-button/overrides';
import { mergeOverrides } from 'baseui';
import { ItemWrapper, MainButtonOption } from '../../../Components/ItemList/DeclarativeView';


export default {
	title: 'Utils/SimpleFocusManager/Search List',
	component: Input,
	argTypes: {},
	args: {
		story: "prod"
	},
	parameters: {
		...Decorator(Primary, ArgsTable, PRIMARY_STORY, [], {}, {})
	},
};


const items = [
	{ id: "1", label: 'Item One', icon: 'mode_edit', selected: true },
	{ id: "2", label: 'Item Two', icon: 'search', disabled: true },
	{
		id: "4", label: 'Item Four', icon: 'mode_edit',
		customLayout: <div>
			<div><b>Title</b></div>
			<div><small>Custom layout</small></div>
		</div>
	},
	{
		id: "5", label: 'Item Five', icon: false, actions: <div className="ml-s mr-xs pl-s border-left border-light">
			<Button className="mr-xs" size="mini" theme="tertiary" focusInset>
				A
			</Button>
			<Button size="mini" theme="tertiary" focusInset>
				B
			</Button>
		</div>
	},
	{
		id: "6", label: 'Item Six', icon: false, selected: true, /* split: true, */
		/* splitContent: <div>
			<h5 className="border-bottom border-light m-0 mb-s">Title:</h5>
			<p>Some custom content/placeholder.</p>
		</div>, */
		actionsOnSelected: true,
		actions: <div className="ml-s mr-xs pl-s border-left border-light">
			<Button className="mr-xs" size="mini" theme="tertiary" focusInset>
				A
			</Button>
			<Button size="mini" theme="tertiary" focusInset>
				B
			</Button>
		</div>
	},
	/* 	{
			id: "7", label: 'Item Seven', icon: 'search', items: [
				{ id: "71", onClick: () => { console.log("click 71") }, label: 'Item Seven.One' },
				{ id: "72", onClick: () => { console.log("click 72") }, label: 'Item Seven.Two' },
			]
		},
		{
			id: "8", label: 'Item Eight', icon: 'search', split: true,
			splitContent: <h5 className="border-bottom border-light m-0 mb-s">Title:</h5>,
			items: [
				{ id: "81", onClick: () => { console.log("click 81") }, label: 'Item Eight.One' },
				{
					id: "82", label: 'Item Eight.Two', split: true, items: [
						{ id: "821", label: 'Item Eight.Two.One' },
						{ id: "822", label: 'Item Eight.Two.Two' },
					]
				},
			]
		}, */
]

const Item = ({ item, mainButtonProps, ...rest }) => {
	return (
		<ItemWrapper key={item.id} {...item} {...rest}>
			<MainButtonOption disabled={item.disabled} {...mainButtonProps}>{item.label}</MainButtonOption>
		</ItemWrapper>
	)
}

const useSelectHandler = () => {
	const [selectedOption, setSelectedOption] = useState<string[]>([]);

	const onClickHandler = (item) => {
		console.log(item)
		setSelectedOption([item.id])
	}

	return {
		selectedOption,
		setSelectedOption,
		onClickHandler
	}
}



export const SearchList = () => {

	const [selectedOption, setSelectedOption] = useState<string[]>([]);

	const [isOpen, setOpen] = useState(false);
	const [value, setValue] = useState("");
	const { handleKeyDown, focusFirst, focusNext, focusPrevious, setupParent, itemFlag, parentRef, inputRef } = useSimpleFocusManager({ xaxisarrows: false })

	const [css] = useStyletron();

	const handleOnChange = (e) => {
		setValue(e.target.value)
	}


	const onClickHandler = (item) => {
		console.log(item)
		setSelectedOption([item.id])
	}


	return (
		<div
			className="d-flex align-items-stretch p-relative"
			style={{
				width: '250px',
			}}
		>
			<Popover inverted showArrow={false}
				onClickOutside={() => { setOpen(false); setValue("") }}
				onEsc={() => { setOpen(false); setValue("") }}
				placement='bottomLeft'
				overrides={mergeOverrides(popoverOverrides as any, {
					Body: {
						props: { className: css({ minWidth: '300px' }) }
					}
				} as any)}
				content={
					<div className="p-s"
						{...setupParent()} >
						{items.map((item, index) => {
							/* if (item.disabled) {disabledCountIteration = disabledCountIteration + 1} */
							/* return (
								<ItemWrapper key={item.id} {...item}
									onClick={() => onClickHandler(item)}
									selected={selectedOption.find((s) => s == item.id)}
									data-key={index}
								>
									<MainButtonOption disabled={item.disabled} {...{
										onKeyDown: (e) => handleKeyDown(e, index, items.length, inputRef.current.children[0]),
										'data-kb-key': index
									}}>{item.label}</MainButtonOption>
								</ItemWrapper>
							); */
							return (<Item key={item.id}
								item={item}
								onClick={() => onClickHandler(item)}
								selected={selectedOption.find((s) => s == item.id)}
								mainButtonProps={{
									onKeyDown: (e) => handleKeyDown(e, index, items.length, inputRef.current.children[0]),
									'data-kb-key': index
								}} />)
						})}
					</div>
				} isOpen={isOpen} >
				<Input
					tabIndex={0}
					name="name"
					id="id-input"
					data-test="test"
					value={value}
					placeholder='Search'
					aria-label="Real label"
					onFocus={() => setOpen(true)}
					clearable
					disableClearTooltip
					onChange={handleOnChange}
					overrides={{
						InputContainer: {
							props: {
								ref: inputRef,
								onKeyDown: (e) => {
									if (e.keyCode === 40) {
										e.preventDefault();
										focusFirst()
										/* firstResult && firstResult.current.props.inputRef.current.focus() */
									}
								}
							}
						},
					}}
				/>
			</Popover>
		</div>
	);
};