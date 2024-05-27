import {
	autoUpdate,
	flip,
	FloatingFocusManager,
	FloatingList,
	FloatingNode,
	FloatingPortal,
	FloatingTree,
	offset,
	safePolygon,
	shift,
	useClick,
	useDismiss,
	useFloating,
	useFloatingNodeId,
	useFloatingParentNodeId,
	useFloatingTree,
	useHover,
	useInteractions,
	useListItem,
	useListNavigation,
	useMergeRefs,
	useRole,
	useTypeahead,
} from '@floating-ui/react';
import * as React from 'react';
import { useStyletron } from 'styletron-react';
import { Button } from '../../Button';

const MenuContext = React.createContext<{
	getItemProps: (userProps?: React.HTMLProps<HTMLElement>) => Record<string, unknown>;
	activeIndex: number | null;
	setActiveIndex: React.Dispatch<React.SetStateAction<number | null>>;
	setHasFocusInside: React.Dispatch<React.SetStateAction<boolean>>;
	isOpen: boolean;
}>({
	getItemProps: () => ({}),
	activeIndex: null,
	setActiveIndex: () => {},
	setHasFocusInside: () => {},
	isOpen: false,
});

interface MenuProps {
	label: string;
	nested?: boolean;
	children?: React.ReactNode;
	icon?: any;
}

export const MenuComponent = React.forwardRef<HTMLButtonElement, MenuProps & React.HTMLProps<HTMLButtonElement>>(
	({ children, label, icon, ...props }, forwardedRef) => {
		const [css] = useStyletron();

		const rootMenuClass = css({
			// fontSize: '16px',
			// borderRadius: '6px',
			// border: '1px solid pink',
			width: 'fit-content',
			// height: 'fit-content',
			':hover': {
				background: 'lightblue',
			},
			'[data-open]': {
				background: 'orange',
			},
		});

		const menuClass = css({
			padding: '4px',
			borderRadius: '6px',
			outline: '0',
			display: 'flex',
			flexDirection: 'column',
			gap: '8px',
			// width: '300px',
			maxHeight: '50vh',
			overflowY: 'auto',
			boxShadow: 'var(--epods--box-shadow-third-bottom)',
			background: 'var(--epods--color-bg-third-elevation)',
			border: '1px solid lightgrey',
		});

		const menuItemClass = css({
			display: 'flex',
			justifyContent: 'start',
			alignItems: 'center',
			// background: 'none',
			// width: '100%',
			// border: 'none',
			// borderRadius: '4px',
			// fontSize: '16px',
			// textAlign: 'left',
			// lineHeight: '1.8',
			// minWidth: '110px',
			// margin: '0',
			// outline: '0',
			// ':focus': {
			// 	background: 'purple',
			// 	color: 'white',
			// },
			// '[data-nested][data-open]:not([data-focus-inside])': {
			// 	background: 'green',
			// 	color: 'white',
			// },
			// '[data-focus-inside][data-open]': {
			// 	background: 'orange',
			// },
		});

		const [isOpen, setIsOpen] = React.useState(false);
		const [hasFocusInside, setHasFocusInside] = React.useState(false);
		const [activeIndex, setActiveIndex] = React.useState<number | null>(null);

		const elementsRef = React.useRef<Array<HTMLButtonElement | null>>([]);
		const labelsRef = React.useRef<Array<string | null>>([]);
		const parent = React.useContext(MenuContext);

		const tree = useFloatingTree();
		const nodeId = useFloatingNodeId();
		const parentId = useFloatingParentNodeId();
		const item = useListItem();

		const isNested = parentId != null;

		const { floatingStyles, refs, context } = useFloating<HTMLButtonElement>({
			nodeId,
			open: isOpen,
			onOpenChange: setIsOpen,
			placement: isNested ? 'right-start' : 'bottom-start',
			middleware: [offset({ mainAxis: isNested ? 0 : 4, alignmentAxis: isNested ? -4 : 0 }), flip(), shift()],
			whileElementsMounted: autoUpdate,
		});

		const hover = useHover(context, {
			enabled: isNested,
			handleClose: safePolygon(),
		});
		const click = useClick(context, {
			event: 'mousedown',
			toggle: !isNested,
			ignoreMouse: isNested,
		});
		const role = useRole(context, { role: 'menu' });
		const dismiss = useDismiss(context, { bubbles: true });
		const listNavigation = useListNavigation(context, {
			listRef: elementsRef,
			activeIndex,
			nested: isNested,
			onNavigate: setActiveIndex,
		});
		const typeahead = useTypeahead(context, {
			listRef: labelsRef,
			onMatch: isOpen ? setActiveIndex : undefined,
			activeIndex,
		});

		const { getReferenceProps, getFloatingProps, getItemProps } = useInteractions([
			hover,
			click,
			role,
			dismiss,
			listNavigation,
			typeahead,
		]);

		// Event emitter allows you to communicate across tree components.
		// This effect closes all menus when an item gets clicked anywhere
		// in the tree.
		React.useEffect(() => {
			if (!tree) return;

			function handleTreeClick() {
				setIsOpen(false);
			}

			function onSubMenuOpen(event: { nodeId: string; parentId: string }) {
				if (event.nodeId !== nodeId && event.parentId === parentId) {
					setIsOpen(false);
				}
			}

			tree.events.on('click', handleTreeClick);
			tree.events.on('menuopen', onSubMenuOpen);

			return () => {
				tree.events.off('click', handleTreeClick);
				tree.events.off('menuopen', onSubMenuOpen);
			};
		}, [tree, nodeId, parentId]);

		React.useEffect(() => {
			if (isOpen && tree) {
				tree.events.emit('menuopen', { parentId, nodeId });
			}
		}, [tree, isOpen, nodeId, parentId]);

		return (
			<FloatingNode id={nodeId}>
				{/* <button
					ref={useMergeRefs([refs.setReference, item.ref, forwardedRef])}
					tabIndex={!isNested ? undefined : parent.activeIndex === item.index ? 0 : -1}
					role={isNested ? 'menuitem' : undefined}
					data-open={isOpen ? '' : undefined}
					data-nested={isNested ? '' : undefined}
					data-focus-inside={hasFocusInside ? '' : undefined}
					className={isNested ? menuItemClass : rootMenuClass}
					{...getReferenceProps(
						parent.getItemProps({
							...props,
							onFocus(event: React.FocusEvent<HTMLButtonElement>) {
								props.onFocus?.(event);
								setHasFocusInside(false);
								parent.setHasFocusInside(true);
							},
						}),
					)}
				>
					{label}
					{isNested && (
						<span aria-hidden style={{ marginLeft: 10, fontSize: 10 }}>
							▶
						</span>
					)}
				</button> */}
				<Button
					ref={useMergeRefs([refs.setReference, item.ref, forwardedRef])}
					tabIndex={!isNested ? undefined : parent.activeIndex === item.index ? 0 : -1}
					role={isNested ? 'menuitem' : undefined}
					data-open={isOpen ? '' : undefined}
					data-nested={isNested ? '' : undefined}
					data-focus-inside={hasFocusInside ? '' : undefined}
					className={menuItemClass}
					{...getReferenceProps(
						parent.getItemProps({
							...props,
							onFocus(event: React.FocusEvent<HTMLButtonElement>) {
								props.onFocus?.(event);
								setHasFocusInside(false);
								parent.setHasFocusInside(true);
							},
						}),
					)}
					iconBefore={icon}
					iconAfter={isNested ? 'keyboard_arrow_right' : undefined}
					size="default"
					aria-label={label}
					theme="tertiary-phantom"
				>
					{label}
				</Button>
				<MenuContext.Provider
					value={{
						activeIndex,
						setActiveIndex,
						getItemProps,
						setHasFocusInside,
						isOpen,
					}}
				>
					<FloatingList elementsRef={elementsRef} labelsRef={labelsRef}>
						{isOpen && (
							<FloatingPortal>
								<FloatingFocusManager
									context={context}
									modal={false}
									initialFocus={isNested ? -1 : 0}
									returnFocus={!isNested}
								>
									<div
										ref={refs.setFloating}
										className={menuClass}
										style={floatingStyles}
										{...getFloatingProps()}
									>
										{children}
									</div>
								</FloatingFocusManager>
							</FloatingPortal>
						)}
					</FloatingList>
				</MenuContext.Provider>
			</FloatingNode>
		);
	},
);

interface MenuItemProps {
	label: string;
	disabled?: boolean;
	icon: string;
}

export const MenuItem = React.forwardRef<
	HTMLButtonElement,
	MenuItemProps & React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ label, disabled, icon, ...props }, forwardedRef) => {
	const [css] = useStyletron();
	const menu = React.useContext(MenuContext);
	const item = useListItem({ label: disabled ? null : label });
	const tree = useFloatingTree();
	const isActive = item.index === menu.activeIndex;

	const buttonClass = css({
		display: 'flex',
		justifyContent: 'space-between',
		alignItems: 'center',
		width: '100%',
		border: 'none',
		borderRadius: '4px',
		fontSize: '16px',
		textAlign: 'left',
		lineHeight: '1.8',
		minWidth: '110px',
		// margin: '0',
		// outline: '0',
		':focus': {
			background: 'brown',
		},
		'[data-nested][data-open]:not([data-focus-inside])': {
			background: 'yellow',
		},
		'[data-focus-inside][data-open]': {
			background: 'blue',
		},
	});

	return (
		<Button
			ref={useMergeRefs([item.ref, forwardedRef])}
			role="menuitem"
			tabIndex={isActive ? 0 : -1}
			disabled={disabled}
			{...menu.getItemProps({
				onClick(event: React.MouseEvent<HTMLButtonElement>) {
					props.onClick?.(event);
					tree?.events.emit('click');
				},
				onFocus(event: React.FocusEvent<HTMLButtonElement>) {
					props.onFocus?.(event);
					menu.setHasFocusInside(true);
				},
			})}
			iconBefore={icon}
			size="default"
			aria-label={label}
			theme="tertiary-phantom"
			// className={menuItemClass}
		>
			{label}
		</Button>
	);

	// return (
	// 	<button
	// 		{...props}
	// 		ref={useMergeRefs([item.ref, forwardedRef])}
	// 		type="button"
	// 		role="menuitem"
	// 		className={buttonClass}
	// 		tabIndex={isActive ? 0 : -1}
	// 		disabled={disabled}
	// 		{...menu.getItemProps({
	// 			onClick(event: React.MouseEvent<HTMLButtonElement>) {
	// 				props.onClick?.(event);
	// 				tree?.events.emit('click');
	// 			},
	// 			onFocus(event: React.FocusEvent<HTMLButtonElement>) {
	// 				props.onFocus?.(event);
	// 				menu.setHasFocusInside(true);
	// 			},
	// 		})}
	// 	>
	// 		{label}
	// 	</button>
	// );
});

export const Menu = React.forwardRef<HTMLButtonElement, MenuProps & React.HTMLProps<HTMLButtonElement>>(
	(props, ref) => {
		const parentId = useFloatingParentNodeId();

		if (parentId === null) {
			return (
				<FloatingTree>
					<MenuComponent {...props} ref={ref} />
				</FloatingTree>
			);
		}

		return <MenuComponent {...props} ref={ref} />;
	},
);
