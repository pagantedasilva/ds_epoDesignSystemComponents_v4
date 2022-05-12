import React, { useState } from 'react';
import { PLACEMENT } from 'baseui/popover';
import { IDummyProps } from './types';
import { Button } from '../Button';
import { overrides as customOverrides } from './overrides';
import { List } from '../List';
import { useStyletron } from 'baseui';
// import { Popover } from '../Popover';
import { Popover } from 'baseui/popover'
import { popoverArrow, popoverStyle, popoverInnerStyle, popOverBodyStyle } from './styles';

import * as meta from '../../meta-data.json';

export const View = (props: IDummyProps) => {
	const {
		items = [],
		onItemSelect,
		styleListContainer = {
			width: '300px'
		},
		icon,
		disabled = false,
		multiselect,
		children,
		buttongroupShape,
		className,
		overrides,
		popoverPlacement = PLACEMENT.bottomLeft,
		shape,
		nestedComponent,
		size,
		onKeyDown,
		...rest
	} = props;

	const _icon: { iconBefore?: any } = icon ? { iconBefore: icon } : {}; //TODO: review types
	const buttonRef = React.createRef<HTMLDivElement>();
	const [css] = useStyletron();

	const onKeyDownHandler = (e: React.KeyboardEvent<HTMLButtonElement>) => {
		switch (e.key) {
			case 'ArrowDown':
				e.preventDefault();
				setOpen(true)
				break;
		}
		onKeyDown && onKeyDown(e);
	};

	const spanRef = React.useRef<any>(null);

	const [isOpen, setOpen] = useState(false);
	const [isOpenn, setOpenn] = useState(false);

	return (
		<div ref={buttonRef} className={`${props.className} ${css({ display: 'inline-flex' })}`} {...props.rootProps} {...{
			'data-epo': `epo-dropdownpanel-${meta.version}`,
			part: `epo-dropdownpanel-${meta.version}`,
		}}>
			{/* <Button
				disabled={disabled}
				iconAfter="keyboard_arrow_down"
				{..._icon}
				{...rest}
				size={size}
				isSelected={isOpen}
				shape={buttongroupShape || shape}
				onKeyDown={onKeyDownHandler}
				onClick={() => setOpenn(!isOpenn)}
			>
				{children || (icon && ' ')}
			</Button>
			{isOpenn && <List
				hideFocusRing
				size={props.size}
				multiselect={multiselect}
				items={items}
				styleListContainer={styleListContainer}
				onItemSelect={(item: any) => {
					item.event.stopPropagation();
					if (!multiselect) {
						setOpenn(false);
					}
					if (onItemSelect) {
						onItemSelect(item);
					}
				}}
				overrides={customOverrides(props)} // TODO: Check fail builds
			/>}
			<p>Real popover</p> */}
			<Popover
				focusLock
				placement={popoverPlacement}
				mountNode={spanRef.current}
				isOpen={isOpen}
				onClick={event => setOpen(!isOpen)}
				onClickOutside={event => setOpen(false)}
				onEsc={() => setOpen(false)}
				content={() =>
					!props.nestedComponent ? (
						<List
							hideFocusRing
							size={props.size}
							multiselect={multiselect}
							items={items}
							styleListContainer={{ ...styleListContainer, boxShadow: 'var(--epods--box-shadow-fourth-bottom)' }}
							onItemSelect={(item: any) => {
								// item.event.stopPropagation();
								console.log('called internally', item.onItemSelect)

								if (!multiselect) {
									setOpen(false);
								}
								if (item.onItemSelect) {
									console.log('called onItemSelect - item', item, onItemSelect)
									item.onItemSelect();
								}

								if (onItemSelect) {
									console.log('called onItemSelect', item, onItemSelect)
									onItemSelect(item);
								}
							}}
							overrides={customOverrides(props)} // TODO: Check fail builds
						/>
					) : (
						nestedComponent
					)
				}
				overrides={{
					Body: {
						style: () => ({
							...popOverBodyStyle(),
							...popoverStyle(),
							width: 'auto',
							height: 'auto',
							backgroundColor: 'transparent',
							overflow: 'visible'
						}),
					},
					Arrow: {
						style: ({ $theme }: any) => {
							return {
								...popoverArrow(),
							};
						},
					},
					Inner: {
						style: ({ $theme }: any) => {
							return {
								...popoverInnerStyle(),
								backgroundColor: 'transparent',
							};
						},
					},
				}}
			>
				<Button
					disabled={disabled}
					iconAfter="keyboard_arrow_down"
					{..._icon}
					{...rest}
					size={size}
					isSelected={isOpen}
					shape={buttongroupShape || shape}
					onKeyDown={onKeyDownHandler}
				>
					{children || (icon && ' ')}
				</Button>
			</Popover>
			<span ref={spanRef}></span>
		</div >
	);
};
// function popoverArrow($theme: any, props: IDummyProps) {
// 	return;
// }
