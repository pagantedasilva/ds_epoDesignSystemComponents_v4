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

export default {
	title: 'Navigation/ItemList/ComboBoxMulti',
	component: Input,
	argTypes: {},
	args: {
		story: 'prod',
	},
	parameters: {
		...Decorator(Primary, ArgsTable, PRIMARY_STORY, [], {}, {}),
	},
};

export const ComboBox = () => {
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
	const { selectedOption, onClickHandler } = useSelectHandler({ isMulti: true });	
	const [chevron, setChevron] = React.useState('keyboard_arrow_down');
	const dropdownRef = React.useRef<any>();
	const [css] = useStyletron();

	React.useEffect(() => {
		setDdWidth(dropdownRef?.current?.clientWidth + 'px');
	}, [dropdownRef]);

	return (
		<>
			<Button
          className={`w-100 justify-content-between text-primary bg 
            ${css(chevron == 'keyboard_arrow_up' ? focusRingOutline : {})} 
            ${css({ ':focus': { ...focusRingOutline, boxShadow: 'none !important' } })}`}
          theme="tertiary"
          iconAfter={chevron}
		  >
			{'Select any item'}
			</Button>
			<select multiple tabIndex={-1} />
			<div
				className="d-flex align-items-stretch p-relative flex-column"
				style={{
					width: '250px',
				}}
				ref={dropdownRef}
			>
				<Input
					tabIndex={0}
					name="name"
					id="id-input"
					data-test="test"
					value={query}
					placeholder="Search"
					aria-label="Real label"
					onFocus={() => setOpen(true)}
					clearable
					disableClearTooltip
					endEnhancer={
						<div className="d-flex align-items-center flex-basis-0">
							<MIcon icon="keyboard_arrow_down" />
						</div>
					}
					onChange={handleOnSearch}
					className={
						isOpen ?
						(css({
							...focusRingNoGap,
							opacity: '0.3'
						}) as any) :
						(css({
							opacity: '0.3'
						}) as any)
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
				<div className="pt-xs" {...setupParent()}>
					{itemResults.map((item, index) => {
						return (
							<Item
								key={item.id}
								id={item.id}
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
								icon={selectedOption.find((s) => s == item.id) ? 'check_box' : 'check_box_outline_blank'}
								actions={item.actions}
								disabled={item.disabled}
								selected={selectedOption.find((s) => s == item.id)}
								mainButtonProps={{
									onClick: () => {
										onClickHandler(item.id);
										setQuery("");
									},
									onKeyDown: (e) => {
										handleKeyDown(e, index, items.length, inputRef.current.children[0]);
									},
									'data-kb-key': index,
								}}
							/>
						);
					})}
				</div>
			</div>
		</>
	);
};
