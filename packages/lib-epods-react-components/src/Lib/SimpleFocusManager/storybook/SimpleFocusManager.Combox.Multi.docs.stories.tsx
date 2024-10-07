import React, { useState } from 'react';
import { Input } from '../../../Components/Input';

import { ArgsTable, PRIMARY_STORY, Primary } from '@storybook/addon-docs';
import { MIcon } from '../../../Components/Icon';
import { Popover } from '../../../Components/Popover';
import { useStyletron } from '../../../Themes';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';

import { mergeOverrides } from 'baseui';
import { popoverOverrides } from '../../../Components/Dropdown-button/overrides';
import { useHighlighterFilter } from '../../../Lib/HighlighterFilter';
import { useSimpleFocusManager } from '../../../Lib/SimpleFocusManager';
import { focusRingNoGap, focusRingOutline } from '../../../Themes/base/focusRing';
import { Item } from '../../../Components/ItemList/components/Item';
import { useSelectHandler } from '../../../Components/ItemList/components/Utils';
import { Button } from '../../../Components/Button';
import { Badge, Checkbox } from '../../../Components';

import { borderColor } from '../../../Utilities/utils/Theming';
import { styled } from '../../../Themes';

export default {
	title: 'Navigation/ItemList/Combo BoxMulti',
	component: Input,
	argTypes: {},
	args: {
		story: 'prod',
	},
	parameters: {
		...Decorator(Primary, ArgsTable, PRIMARY_STORY, [], {}, {}),
	},
};

const CheckboxOn = styled<'span', { ishighlighted }>('span', ({ ishighlighted }: any) => {
	return {
	  display: 'flex',
	  height: '18px',
	  width: '18px',
	  ...borderColor('var(--epods--color-bluegrey-500)'),
	  borderWidth: '1px',
	  borderStyle: 'solid',
	  boxShadow: 'none',
	  borderRadius: 'var(--epods--border-radius)',
	  backgroundColor: 'var(--epods--color-bg-primary)',
	 // backgroundColor: ishighlighted ? 'var(--epods--color-bg-primary-hover)' : 'var(--epods--color-bg-primary)',
	  marginRight: '8px',
	  paddingLeft: '0px',
	};
  });
  
  const CheckboxOff = styled<'span', { ishighlighted }>('span', ({ ishighlighted }: any) => {
	return {
	  display: 'flex',
	  height: '18px',
	  width: '18px',
	  ...borderColor('var(--epods--color-bluegrey-500)'),
	  borderWidth: '1px',
	  borderStyle: 'solid',
	  boxShadow: 'white 0px 0px 0px 2px inset',
	  borderRadius: 'var(--epods--border-radius)',
	//   backgroundColor: ishighlighted
	// 	? 'var(--epods--color-bg-inactive-boxes-hover)'
	// 	: 'var(--epods--color-bg-inactive-boxes)',
	  marginRight: '8px',
	  paddingLeft: '0px',
	};
  });

export const ComboBoxMulti = () => {
	const items = [
		{
			id: 1,
			label: 'Checkbox component',
		},
		{
			id: 2,
			label: 'Dialog component',
		},
		{
			id: 3,
			label: 'Button component',
		},
		{
			id: 4,
			label: 'Dropdown component',
		},
		{
			id: 5,
			label: 'Popover component',
		},
		{
			id: 6,
			label: 'Drawer component',
		},
		{
			id: 7,
			label: 'Select component',
		},
		{
			id: 8,
			label: 'Feedback component',
		},
		{
			id: 9,
			label: 'Aside component',
		},
		{
			id: 10,
			label: 'Notification component',
		},
	];

	const [ddWidth, setDdWidth] = useState('');
	const [isOpen, setOpen] = useState(false);
	const { handleKeyDown, focusFirst, setupParent, inputRef } = useSimpleFocusManager();
	const { handleOnSearch, itemResults, Highlighter, setQuery, query } = useHighlighterFilter(items, ['label']);
	const { selectedOption, setSelectedOption, onClickHandler } = useSelectHandler({ isMulti: true });
	const [chevron, setChevron] = React.useState('keyboard_arrow_down');
	const [isSelectAll, setIsSelectAll] = React.useState(false);
	const [allSelected, setAllSelected] = React.useState(false);
	const [isAutoSave, setIsAutoSave] = React.useState(false);
	const dropdownRef = React.useRef<any>();
	const selectAllRef = React.useRef<any>();
	const autoSaveRef = React.useRef<any>();
	const saveRef = React.useRef<any>();
	const [savedOptions, setSavedOptions] = React.useState<any>([]);
	const [css] = useStyletron();

	React.useEffect(() => {
		setDdWidth(dropdownRef?.current?.clientWidth + 'px');
	}, [dropdownRef]);

	React.useEffect(() => {
		if (isAutoSave) {
			setSavedOptions(selectedOption)
		}
	}, [isAutoSave])

	React.useEffect(() => {
		console.log("selectedOption", selectedOption)
		isAutoSave && setSavedOptions(selectedOption)
	}, [selectedOption])

	const handleSelectAll = () => {
		if (allSelected) {
			setSelectedOption([])
			setAllSelected(false);
			isAutoSave && setSavedOptions([])
		} else {
			setSelectedOption(itemResults.map(item => item.id));
			setAllSelected(true);
			isAutoSave && setSavedOptions(itemResults.map(item => item.id))
		}
	}

	const checkAllSelected = () => {
		return itemResults.every(item => selectedOption.includes(item.id));
	}

	return (
		<>
			<select multiple tabIndex={-1} className="d-none" />
			<div
				className="d-flex align-items-stretch p-relative flex-column"
				style={{
					width: '250px',
				}}
				ref={dropdownRef}
			>

				<Popover
					inverted
					showArrow={false}
					onClickOutside={() => {
						setOpen(false);
						setQuery("");
					}}
					onEsc={() => {
						setOpen(false);
						setQuery("");
					}}
					
					placement="bottomLeft"
					overrides={mergeOverrides(
						popoverOverrides as any,
						{
							Body: {
								props: { className: css({ maxWidth: ddWidth }) },
							},
						} as any,
					)}
					onClick={() => {
						setOpen(!isOpen);
						focusFirst();
					}}
					content={
						<div className={css({width: dropdownRef.current ? dropdownRef.current.clientWidth + 'px' : '300px'})}>
							<Input
								tabIndex={0}
								name="name"
								id="id-input"
								data-test="test"
								value={query}
								placeholder="Search"
								aria-label="Real label"
								clearable
								disableClearTooltip
								onFocus={() => {
									setOpen(true) // Needed?
								}}
								onClick={(e) => {
									e.stopPropagation();

									inputRef.current.children[0].select();
								}}
								onChange={(e) => {
									handleOnSearch(e);
									setAllSelected(checkAllSelected())
									//setAllSelected(false);
								}}
								className={
									`m-m w-auto ${isOpen ?
										(css({
											...focusRingNoGap,
										}) as any) :
										(css({
										}) as any)}`
								}
								overrides={{
									InputContainer: {
										props: {
											ref: inputRef,
											onKeyDown: (e) => {
												// Arrow down
												if (e.keyCode === 40) {
													e.preventDefault();
													focusFirst();
												}
												// Escape
												/* if (e.keyCode === 27) {
													e.preventDefault();
													e.stopPropagation();
													setQuery("");
												} */
											},
										},
									},
								}}
								autoComplete="off"
								aria-autocomplete="none"
							/>
							{query != "" &&
								<div className="px-s2"
									onKeyDown={(e) => {
										// Arrow left
										if (e.keyCode === 37) {
											e.preventDefault();
											inputRef.current.children[0].focus();
											inputRef.current.children[0].select();
											//inputRef.current.focus();
										}
										// Arrow right
										if (e.keyCode === 39) {
											e.preventDefault();
											focusFirst();
										}
									}}>
									<Checkbox ref={selectAllRef} checked={allSelected} onChange={() => { handleSelectAll(); setAllSelected(!isSelectAll) }}><b>Select all</b></Checkbox>
								</div>
							}
							<div className="pt-xs" {...setupParent()}
								onKeyDown={(e) => {
									// Arrow left
									if (e.keyCode === 37) {
										e.preventDefault();
										//focus checkbox
										if (query == "") {
											inputRef.current.children[0].focus();
										} else {
											selectAllRef.current.inputRef.current.focus();
										}
										//inputRef.current.focus();
									}
									// Arrow right
									if (e.keyCode === 39) {
										e.preventDefault();
										autoSaveRef.current.inputRef.current.focus();
										//focusFirst();
										// focus footer
									}
								}}>

								{itemResults.map((item, index) => {
									return (
										<Item
											//key={item.id}
											key={index + 1} //{item.id}
											id={item.id}
											//id={index + 1} //{item.id}
											label={
												<Highlighter
													highlightClassName={css({
														color: `var(--epods--color-text-primary)`,
														fontFamily: `var(--epods--font-base-bold)`,
														background: 'transparent',
													})}
													className={'d-block text-ellipsis-1 text-left'}
													searchWords={[query]}
													autoEscape
													textToHighlight={item.label}
												/>
											}
											iconSize="18px"
											icon={selectedOption.find((s) => s == item.id)
												? <CheckboxOn ishighlighted/> //<Checkbox readOnly disabled checked className="mr-s" />
												: <CheckboxOff ishighlighted/> //<Checkbox readOnly disabled className="mr-s" />
											}
											//icon={selectedOption.find((s) => s == index + 1) ? 'check_box' : 'check_box_outline_blank'}
											actions={item.actions}
											disabled={item.disabled}
											selected={selectedOption.find((s) => s == item.id)}
											//selected={selectedOption.find((s) => s == index + 1)}
											mainButtonProps={{
												onClick: () => {
													onClickHandler(item.id)
													setAllSelected(checkAllSelected())
													//isAutoSave && setSavedOptions(selectedOption)
													//onClickHandler(index + 1);
													//setQuery("");
												},
												onKeyDown: (e) => {
													// Ctrl + A
													if (e.ctrlKey && e.keyCode == 65) {
														e.preventDefault();
														handleSelectAll();
														setIsSelectAll(!isSelectAll);
													} else {
														handleKeyDown(e, index, itemResults.length, inputRef.current.children[0]);
													}
												},
												'data-kb-key': index,
											}}
										/>
									);
								})}
							</div>
							<hr className="my-m" />
							<div className="d-flex justify-content-between px-m pb-m">

								<div
									onKeyDown={(e) => {
										// Arrow left
										if (e.keyCode === 37) {
											e.preventDefault();
											focusFirst();
											//inputRef.current.focus();
										}
										// Arrow right
										if (e.keyCode === 39) {
											e.preventDefault();
											saveRef.current.focus();
										}
									}}>
									<Checkbox ref={autoSaveRef} checked={isAutoSave} onChange={() => setIsAutoSave(!isAutoSave)}>Autosave</Checkbox>
								</div>

								<div
									onKeyDown={(e) => {
										// Arrow left
										if (e.keyCode === 37) {
											e.preventDefault();
											autoSaveRef.current.inputRef.current.focus();
											//inputRef.current.focus();
										}
									}}>
									<Button ref={saveRef} theme="primary" disabled={isAutoSave} onClick={() => {
										setOpen(false);
										setQuery("");
										setSavedOptions(selectedOption)
									}}>Save</Button>
								</div>
							</div>
						</div>
					}
					isOpen={isOpen}
				>
					<Button
						className={`w-100 justify-content-between text-primary bg 
							${css(chevron == 'keyboard_arrow_up' ? focusRingOutline : {})} 
							${css({ ':focus': { ...focusRingOutline, boxShadow: 'none !important' } })}`}
						theme="tertiary"
						iconAfter={chevron}

						onKeyDown={(e) => {
							if (e.keyCode === 40) {
								e.preventDefault();
								setOpen(true);
								focusFirst();
							}
						}}
					>
						<div className="d-flex align-items-center justify-content-between flex-grow-1">
							{savedOptions.length > 0 ? 'Selected items' : <span className='text-muted text-regular'>Select any item</span>}
							<Badge>{savedOptions.length}</Badge>
						</div>
					</Button>

				</Popover>




			</div>
		</>
	);
};
