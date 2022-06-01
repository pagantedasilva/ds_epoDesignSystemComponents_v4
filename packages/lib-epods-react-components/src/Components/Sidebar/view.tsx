import React from 'react';
import { styled } from 'baseui';
import { useStyletron } from 'baseui';
import { Theme } from '../../Themes/themeProvider/ThemeProvider';
import { MIcon } from '../Icon';
import { StyletronComponent } from 'styletron-react';
import { ComponentWithAs } from '../../Utilities/types/As';
import { SidebarGroupProps, SidebarItemProps } from '.';
import { STYLES, itemStyles } from './styles';
import { IDummyProps } from './types';
import { StatefulTooltip } from '../Tooltip';
import { ArrowDirection, FocusManager } from '../../Lib/FocusManager';

export const SidebarGroup: React.FC<SidebarGroupProps> = ({ children, ...rest }) => {
	const [css] = useStyletron();

	if (React.Children.count(children) === 0) {
		return null;
	}

	return (
		<nav className={css(STYLES.GROUP)} {...rest}>
			<ul role="list" className={css(STYLES.GROUP_LIST)}>
				{React.Children.map(children || null, (child, i) => {
					if (!child) {
						return null;
					}
					return (
						<li key={i} role="listitem">
							{child}
						</li>
					);
				})}
			</ul>
		</nav>
	);
};

const StyledSidebarItem = styled<SidebarItemProps, 'a', typeof Theme>('a', itemStyles);
const StyledSidebarItemAsButton = styled<SidebarItemProps, 'button', typeof Theme>('button', itemStyles);

export const SidebarItem: ComponentWithAs<any, SidebarItemProps> = ({
	as = 'a',
	hasTooltip = true,
	isCollapsible = true,
	icon,
	isactive,
	children,
	size = "default",
	isContentPushed,
	asOverlay,
	...rest
}) => {
	const [css] = useStyletron();
	const { isCollapsed } = React.useContext(SidebarContext);
	const Component: StyletronComponent<any> =
		as === 'a'
			? StyledSidebarItem
			: as === 'button'
				? StyledSidebarItemAsButton
				: styled<SidebarItemProps, any, typeof Theme>(as, itemStyles);

	const Item: React.FC = props => (
		<Component
			// ref={ref}
			icon={icon}
			isactive={isactive}
			icononly={isCollapsible ? isCollapsible?.toString() : 'false'}
			{...(isactive === 'true' ? { 'aria-current': 'location' } : {})}
			data-epo="epo-sidebar-item"
			// // TODO: we should be using a tooltip, but meanwhile, this
			// // provides some help for mouse users.
			{...props} // {...(isCollapsed ? { title: children } : {})}
			{...rest}
		>
			{icon ? (
				<MIcon
					icon={icon}
					size={'medium'}
					className={css({
						...STYLES.ICON,
						...(isCollapsed ? {} : STYLES.ICON_WITH_TEXT),
					})}
				/>
			) : null}

			<span
				className={css({
					...STYLES.LABEL,
					color:
						isactive === 'true' ? 'var(--epods--item-selected-text)' : 'var(--epods--color-text-primary)',
				})}
				hidden={isCollapsible ? isCollapsed : false}
			>
				{children}
			</span>
		</Component>
	);

	if (hasTooltip && isCollapsed) {
		return (
			<StatefulTooltip
				ignoreBoundary
				content={children}
				autoFocus={false}
				focusLock={false}
				returnFocus={false}
				placement="right"
			>
				<Item />
			</StatefulTooltip>
		);
	}

	return <Item />;
};

const SidebarContext = React.createContext({ isCollapsed: false });
export const CustomSidebar: React.FC<IDummyProps> = ({
	defaultIsCollapsed = true,
	bottomGroup,
	children,
	onIsCollapsedChange,
	widthExpanded = '38rem',
	collapseButtonPlacement = 'bottom',
	hideCollapseButton = false,
	asOverlay = false,
	size = "default",
	...rest
}) => {
	const [css] = useStyletron();
	const { className, ...restWithoutClassName } = rest;
	const [isCollapsed, setIsCollapsed] = React.useState(defaultIsCollapsed);
	const collapseButton = React.useRef<any>();

	if (!children && !bottomGroup) {
		throw new Error('Sidebar needs to have either one of `children` or `bottomGroup` passed as prop.');
	}

	React.useEffect(() => {
		collapseButton?.current?.querySelector('button')?.focus();
	}, [isCollapsed]);

	/**
	 * To create space for Pin button
	 */
	const sidebarContainerHeight = {
		height: asOverlay ? 'var(--epods--sidebar-overlay-' + size + '-saveheight)' : '100%'
	};
	const parentClassName = isContentPushed
		? css(sidebarContainerHeight)
		: css({ position: 'relative', width: 'var(--epods--sidebar-overlay-' + size + '-collapsed-width)', ...sidebarContainerHeight });

	const OverlayButton: StyletronComponent<any> = StyledSidebarItemAsButton;

	const contentShadow = asOverlay && !isCollapsed
		? 'var(--epods--box-shadow-fifth-right)'
		: 'none'

	const overShadow = () => {
		return isContentPushed
			? 'none'
			: contentShadow;
	}

	const cssVersion = `epo-sidebar-${meta.version}`;

	const renderChildrenWithProps = (children: any, props: any) => React.Children.map(children, child => {
		if (React.isValidElement(child)) {
			return cloneWithProp(child, { ...props });
		}
		return child;
	});

	const iconNavigation = isCollapsed || isHoverActive ? 'expand_area' : 'collapsed_area';
	const navigationLabel = isCollapsed ? 'Expand' : 'Collapse';
	const iconType = isContentPushed ? 'collapsed_area' : 'expand_area';

	return (
		<SidebarContext.Provider value={{ isCollapsed }}>
			<FocusManager direction={ArrowDirection.UpDown} whitelistSelector={"[data-epo='epo-sidebar-item']"}>
				<div
					data-epo="epo-sidebar"
					className={
						css({ ...STYLES.CONTAINER, width: isCollapsed ? 'auto' : widthExpanded }) +
						` ${className || ''}`
					}
					{...restWithoutClassName}
				>
					{!hideCollapseButton && collapseButtonPlacement === 'top' && (
						<div ref={collapseButton} className={css(STYLES.COLLAPSE_BUTTON_CONTAINER)}>
							<SidebarItem
								as="button"
								icon={isCollapsed ? 'expand_area' : 'collapsed_area'}
								icononly={isCollapsed?.toString()}
								onClick={() => {
									setIsCollapsed(!isCollapsed);
									// debugger;
								}}
								aria-pressed={isCollapsed}
								aria-label="collapse"
								data-epo="epo-sidebar-collapse"
							>
								{isCollapsed ? 'Expand' : 'Collapse'}
							</SidebarItem>
						</div>
					)}
					<div className={css(STYLES.SCROLLABLE_CONTAINER)}>{children}</div>
					<div className={css(STYLES.LAST_GROUP)}>
						{bottomGroup}
						{!hideCollapseButton && collapseButtonPlacement === 'bottom' && (
							<div ref={collapseButton} className={css(STYLES.COLLAPSE_BUTTON_CONTAINER)}>
								<SidebarItem
									asOverlay={asOverlay}
									isContentPushed={isContentPushed}
									as="button"
									icon={isCollapsed ? 'expand_area' : 'collapsed_area'}
									icononly={isCollapsed?.toString()}
									onClick={() => {
										setIsCollapsed(!isCollapsed);
										// debugger;
									}}
									aria-pressed={isCollapsed}
									aria-label="collapse"
									data-epo="epo-sidebar-collapse"
								>
									{isCollapsed ? 'Expand' : 'Collapse'}
								</SidebarItem>
							</div>
						)}
						<div className={css(STYLES.SCROLLABLE_CONTAINER)}>{renderChildrenWithProps(children, { size })}
						</div>
						<div className={css(STYLES.LAST_GROUP)}>
							{renderChildrenWithProps(bottomGroup, { size })}
							{!asOverlay && !hideCollapseButton && collapseButtonPlacement === 'bottom' && (
								<div ref={collapseButton} className={css(STYLES.COLLAPSE_BUTTON_CONTAINER)}>
									<SidebarItem
										asOverlay={asOverlay}
										isContentPushed={isContentPushed}
										as="button"
										icon={iconNavigation}
										icononly={isCollapsed?.toString()}
										onClick={onClickPinButton}
										aria-pressed={isCollapsed}
										aria-label="collapse"
										data-epo="epo-sidebar-collapse"
										size={size}
									>
										{navigationLabel}
									</SidebarItem>
								</div>
							)}
						</div>
					</div>
				</div>
				{asOverlay ? (
					<OverlayButton className={"border border-light border-top-0 " + css({
						justifyContent: isContentPushed ? 'flex-end' : 'center',
						height: 'var(--epods--sidebar-overlay-' + size + '-button)'
					})}
						onClick={onClickPinButton}
						onMouseEnter={onMouseEnter}
						onMouseLeave={onMouseLeave}
						data-epo="epo-sidebar-30x"
					>
						<MIcon
							icon={iconType}
							color="var(--epods--color-text-primary)"
							size="small"
						/>
					</OverlayButton>
				) : (
					<span></span>
				)}
			</FocusManager>
		</SidebarContext.Provider>
	);
};
