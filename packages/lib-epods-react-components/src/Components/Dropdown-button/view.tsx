import React from 'react';
import { StatefulPopover, PLACEMENT } from 'baseui/popover';
import { IDummyProps } from './types';
import { Button } from '../Button';
import { overrides as customOverrides } from './overrides';
import { List } from '../List';
import { useStyletron } from 'baseui';
import { css } from 'cypress/types/jquery';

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
		forceShape,
		className,
		overrides,
		popoverPlacement = PLACEMENT.bottomLeft,
		shape,
		size,
		onKeyDown,
		...rest
	} = props;

	const _icon: { iconBefore?: string } = icon ? { iconBefore: icon } : {};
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

	return (
		<div ref={buttonRef} className={css({ marginLeft: '0.1rem' })} {...props.rootProps}>
			<StatefulPopover
				focusLock
				placement={popoverPlacement}
				content={({ close }) => (
					<List
						size={props.size}
						multiselect={multiselect}
						items={items}
						styleListContainer={styleListContainer}
						onItemSelect={(item: any) => {
							if (!multiselect) {
								close();
							}
							if (onItemSelect) {
								onItemSelect(item);
							}
						}}
						overrides={customOverrides(props, close)}
					/>
				)}
			>
				<Button
					disabled={disabled}
					className={'mb-s ' + className}
					iconAfter="keyboard_arrow_down"
					{..._icon}
					{...rest}
					size={size}
					shape={forceShape || shape}
					onKeyDown={onKeyDownHandler}
				>
					{props.children || (icon && ' ')}
				</Button>
			</StatefulPopover>
		</div>
	);
};
