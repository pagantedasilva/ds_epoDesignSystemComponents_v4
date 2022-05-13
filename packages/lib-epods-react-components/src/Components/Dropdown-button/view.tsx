import React, { useState } from 'react';
import { PLACEMENT } from 'baseui/popover';
import { IDummyProps } from './types';
import { Button } from '../Button';
import { overrides as customOverrides, popoverOverrides } from './overrides';
import { List } from '../List';
import { useStyletron } from 'baseui';
import { Popover } from '../Popover';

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

	const closeDropdownButton = () => {
		setOpen(false);
	}

	const spanRef = React.useRef<any>(null);

	const [isOpen, setOpen] = useState(false);

	return (
		<div ref={buttonRef} className={`${props.className} ${css({ display: 'inline-flex' })}`} {...props.rootProps} {...{
			'data-epo': `epo-dropdownpanel-${meta.version}`,
			part: `epo-dropdownpanel-${meta.version}`,
		}}>
			<Popover
				focusLock
				placement={popoverPlacement}
				mountNode={spanRef.current}
				isOpen={isOpen}
				onClick={event => {
					setOpen(!isOpen)
				}}
				onClickOutside={() => {
					closeDropdownButton();
				}}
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
							overrides={customOverrides({ props, onClickOutside: closeDropdownButton })}
						/>
					) : (
						nestedComponent
					)
				}
				overrides={popoverOverrides}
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
		</div>
	);
};