import { mergeOverrides, useStyletron } from 'baseui';
import { PLACEMENT } from 'baseui/popover';
import React from 'react';
import { Button } from '../Button';
import { List } from '../List';
import { Popover } from '../Popover';
import { overrides as customOverrides, popoverOverrides as customPopoverOverrides } from './overrides';
import { IDummyProps } from './types';

import meta from '../../meta-data.json';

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
		buttonGroupShape,
		callToClose,
		className,
		buttonClassName,
		overrides,
		popoverPlacement = PLACEMENT.bottomLeft,
		shape,
		nestedComponent,
		size,
		onKeyDown,
		iconChevron = 'keyboard_arrow_down',
		closeOnScroll,
		ignoreBoundary,
		onClose,
		isCustomSizeList = false,
		type = 'button',
		popoverOverrides,
		popoverMountNode,
		showArrow = false,
		popoverListOverrides = {},
		popoverProps,
		isPopoverOpen = false,
		onOpenCallback,
		onClick,
		buttonOverrides,
		...rest
	} = props;

	const _icon: { iconBefore?: string } = icon ? { iconBefore: icon } : {};
	const buttonRef = React.createRef<HTMLDivElement>();
	const [css] = useStyletron();

	// The component instance will be extended
	// with whatever you return from the callback passed
	// as the second argument
	React.useImperativeHandle(ref, () => ({
		setClose() {
			setOpen(false);
			if (onClose) {
				onClose();
			}
		},
	}));

	const onKeyDownHandler = (e: React.KeyboardEvent<HTMLButtonElement>) => {
		switch (e.key) {
			case 'ArrowDown':
				e.preventDefault();
				setOpen(true);
				break;
		}
		onKeyDown && onKeyDown(e);
	};

	const closeDropdownButton = () => {
		setOpen(false);
		if (onClose) {
			onClose();
		}
	};

	const handleScroll = React.useCallback(() => {
		if (closeOnScroll) {
			setOpen(false);
			if (onClose) {
				onClose();
			}
		}
	}, [closeOnScroll]);

	const spanRef = React.useRef(null);
	const [isOpen, setOpen] = React.useState(false);
	const [isPrevPopoverOpen, setIsPrevPopoverOpen] = React.useState(isPopoverOpen);

	if (isPopoverOpen !== isPrevPopoverOpen) {
		setOpen(isPopoverOpen);
		setIsPrevPopoverOpen(isPopoverOpen);
	}

	React.useEffect(() => {
		setOpen(false);
	}, [callToClose]);

	React.useEffect(() => {
		if (window.self === closeOnScroll) {
			window.addEventListener('scroll', handleScroll);
		} else if (closeOnScroll === 'all' || closeOnScroll === true) {
			document.addEventListener('scroll', handleScroll, true);
		} else {
			closeOnScroll?.current?.addEventListener('scroll', handleScroll, true);
		}
	}, [closeOnScroll, handleScroll]);

	React.useEffect(() => {
		return () => {
			// Anything in here is fired on component unmount.
			if (window.self === closeOnScroll) {
				window.removeEventListener('scroll', handleScroll);
			} else if (closeOnScroll === 'all' || closeOnScroll === true) {
				document.removeEventListener('scroll', handleScroll, true);
			} else {
				closeOnScroll?.current?.removeEventListener('scroll', handleScroll, true);
			}
		};
	}, [closeOnScroll, handleScroll]);

	const PopoverContent = () => {
		return props.nestedComponent ? (
			nestedComponent
		) : (
			<List
				hideFocusRing
				size={props.size}
				multiselect={multiselect}
				items={items}
				styleListContainer={styleListContainer}
				isCustom={isCustomSizeList}
				onItemSelect={(item) => {
					item.event.stopPropagation();

					if (!multiselect) {
						setOpen(false);
					}

					if (onItemSelect) {
						onItemSelect(item);
					}
				}}
				overrides={mergeOverrides(
					customOverrides({
						props,
						onClickOutside: closeDropdownButton,
						onCloseList: closeDropdownButton,
					}),
					popoverListOverrides,
				)}
			/>
		);
	};

	const chevronIconLookup = {
		string: iconChevron,
		boolean: iconChevron ? 'keyboard_arrow_down' : undefined,
	};
	const chevronIcon = chevronIconLookup[typeof iconChevron];

	return (
		<div
			data-testid="epo-dropdownpanel"
			ref={buttonRef}
			className={`${props.className} ${css({ display: 'inline-flex' })}`}
			{...props.rootProps}
			{...{
				'data-epo': `epo-dropdownpanel-${meta.version}`,
				part: `epo-dropdownpanel-${meta.version}`,
			}}
		>
			<Popover
				focusLock
				placement={popoverPlacement}
				mountNode={popoverMountNode || spanRef.current!}
				ignoreBoundary={ignoreBoundary}
				showArrow={showArrow}
				isOpen={isOpen}
				onClick={() => {
					const _getOpen = !isOpen;
					setOpen(!isOpen);
					_getOpen && onOpenCallback && onOpenCallback();
				}}
				onClickOutside={() => {
					closeDropdownButton();
				}}
				onEsc={() => {
					setOpen(false);
					if (onClose) {
						onClose();
					}
				}}
				inverted
				content={PopoverContent}
				overrides={
					popoverOverrides ? mergeOverrides(customPopoverOverrides, popoverOverrides) : customPopoverOverrides
				}
				{...popoverProps}
			>
				<Button
					disabled={disabled}
					iconAfter={chevronIcon}
					onClick={(e) => {
						if (onClick) onClick(e);
					}}
					{..._icon}
					{...rest}
					overrides={buttonOverrides}
					size={size}
					isSelected={isOpen}
					shape={buttonGroupShape || shape}
					className={buttonClassName}
					onKeyDown={onKeyDownHandler}
					type={type}
				>
					{children || (icon && ' ')}
				</Button>
			</Popover>
			<span ref={spanRef}></span>
		</div>
	);
});
