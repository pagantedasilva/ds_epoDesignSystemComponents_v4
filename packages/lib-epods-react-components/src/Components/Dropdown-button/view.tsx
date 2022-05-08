import React, { useState } from 'react';
import { PLACEMENT } from 'baseui/popover';
import { IDummyProps } from './types';
import { Button } from '../Button';
import { overrides as customOverrides } from './overrides';
import { List } from '../List';
import { useStyletron } from 'baseui';
import { Popover } from '../Popover';
import { popoverArrow, popoverStyle, popoverInnerStyle, popOverBodyStyle } from './styles';

import * as meta from '../../meta-data.json';

export const View = React.forwardRef((props: IDummyProps, ref: any) => {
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
		iconChevron = "keyboard_arrow_down",
		callToClose,
		...rest
	} = props;

	const _icon: { iconBefore?: any } = icon ? { iconBefore: icon } : {}; //TODO: review types
	const buttonRef = React.createRef<HTMLDivElement>();
	const [css] = useStyletron();
	const [changed, setChanged] = React.useState<any>(null);

	// The component instance will be extended
	// with whatever you return from the callback passed
	// as the second argument
	React.useImperativeHandle(ref, () => ({
		setClose() {
			setOpen(false)
		}
	}));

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

	React.useEffect(() => {
		setOpen(false);
	}, [callToClose]);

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
				onClick={event => setOpen(!isOpen)}
				onClickOutside={event => setOpen(false)}
				onEsc={() => setOpen(false)}
				inverted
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
							...popoverStyle(),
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
					iconAfter={typeof iconChevron == 'string' ? iconChevron as string : iconChevron === true ? "keyboard_arrow_down" : undefined}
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
});
// function popoverArrow($theme: any, props: IDummyProps) {
// 	return;
// }
