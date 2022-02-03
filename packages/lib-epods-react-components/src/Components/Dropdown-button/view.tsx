import React, { useState } from 'react';
import { StatefulPopover, PLACEMENT } from 'baseui/popover';
import { IDummyProps } from './types';
import { Button } from '../Button';
import { overrides as customOverrides } from './overrides';
import { List } from '../List';
import { useStyletron } from 'baseui';
import { Popover } from '../Popover';
import { popoverArrow, popoverInnerStyle } from './styles';
import { popOverBodyStyle } from '../Dropdown/styles';
import * as meta from '../../meta-data.json';

export const View = (props: IDummyProps) => {
	const {
		items = [],
		onItemSelect,
		styleListContainer = {
			width: '300px',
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
				let element: HTMLElement = buttonRef?.current?.lastChild as HTMLElement;
				element.click();
				break;
		}
		onKeyDown && onKeyDown(e);
	};

	const spanRef = React.useRef<any>(null);

	const [isOpen, setOpen] = useState(false);

	return (
		<div ref={buttonRef} className={css({ marginLeft: '1px' })} {...props.rootProps} {...{
			'data-epo': `epo-dropdownpanel-${meta.version}`,
			part: `epo-dropdownpanel-${meta.version}`,
		}}>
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
							styleListContainer={styleListContainer}
							onItemSelect={(item: any) => {
								item.event.stopPropagation();
								if (!multiselect) {
									setOpen(false);
								}
								if (onItemSelect) {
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
						}),
						/* props: {
							'data-epo': `epo-dropdown-${meta.version}`,
							part: `epo-dropdown-${meta.version}`,
						}, */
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
							};
						},
					},
				}}
			>
				<Button
					disabled={disabled}
					className={className}
					iconAfter="keyboard_arrow_down"
					{..._icon}
					{...rest}
					size={size}
					shape={buttongroupShape || shape}
					onKeyDown={onKeyDownHandler}
				>
					{children || (icon && ' ')}
				</Button>
			</Popover>
			<span ref={spanRef}></span>
		</div>
	);
};
// function popoverArrow($theme: any, props: IDummyProps) {
// 	return;
// }
