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
import { focusRingNoGap } from '../../../Themes/base/focusRing';
import { Item } from '../../../Components/ItemList/components/Item';
import { useSelectHandler } from '../../../Components/ItemList/components/Utils';

export default {
	title: 'Navigation/ItemList/ComboBox',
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

export const ComboBox = () => {
	const items = [
		{
			id: 1,
			label: 'Checkbox component extra large label to be truncated',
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
			label: 'Checkbox component',
		},
		{
			id: 7,
			label: 'Dialog component',
		},
		{
			id: 8,
			label: 'Button component',
		},
		{
			id: 9,
			label: 'Checkbox component',
		},
		{
			id: 10,
			label: 'Dropdown component',
		},
	];

	const [ddWidth, setDdWidth] = useState('');
	const [isOpen, setOpen] = useState(false);
	const { handleKeyDown, focusFirst, setupParent, inputRef } = useSimpleFocusManager();
	const { handleOnSearch, itemResults, Highlighter, setQuery, query } = useHighlighterFilter(items, ['label']);
	const { selectedOption, onClickHandler } = useSelectHandler();
	const dropdownRef = React.useRef<any>();
	const [css] = useStyletron();

	React.useEffect(() => {
		setDdWidth(dropdownRef?.current?.clientWidth + 'px');
	}, [dropdownRef]);

	return (
		<div
			className="d-flex align-items-stretch p-relative"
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
				}}
				onEsc={() => {
					setOpen(false);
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
				content={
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
									actions={item.actions}
									disabled={item.disabled}
									icon={item.icon}
									selected={selectedOption.find((s) => s == item.id)}
									mainButtonProps={{
										onClick: () => {
											onClickHandler(item.id);
											setQuery(item.label);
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
				}
				isOpen={isOpen}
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
						isOpen &&
						(css({
							...focusRingNoGap,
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
			</Popover>
		</div>
	);
};
