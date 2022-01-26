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
import { paddingSize } from '../../Utilities/utils/Theming';

export const SidebarGroup: React.FC<SidebarGroupProps> = ({ children, ...rest }) => {
	const [css] = useStyletron();

	if (React.Children.count(children) === 0) {
		return null;
	}

	return (
		<nav className={css(STYLES.GROUP)} {...rest}>
			<ul className={css(STYLES.GROUP_LIST)}>
				{React.Children.map(children || null, (child, i) => {
					if (!child) {
						return null;
					}
					return <li key={i}>{child}</li>;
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
				<div>
					<Item />
				</div>
			</StatefulTooltip>
		);
	}

	return <Item />;
};

const SidebarContext = React.createContext({
	isCollapsed: false,
});

function useDidUpdateEffect(fn: Function, inputs: Array<any>) {
	const didMountRef = React.useRef(false);

	React.useEffect(() => {
		if (didMountRef.current) fn();
		else didMountRef.current = true;
	}, [fn]);
}

export const CustomSidebar: React.FC<IDummyProps> = ({
	defaultIsCollapsed = true,
	bottomGroup,
	children,
	onIsCollapsedChange,
	widthExpanded = '380px',
	collapseButtonPlacement = 'bottom',
	hideCollapseButton = false,
	asOverlay = false,
	...rest
}) => {
	const [css] = useStyletron();
	const { className, ...restWithoutClassName } = rest;
	const [isCollapsed, setIsCollapsed] = React.useState(defaultIsCollapsed);
	const [isHoverActive, setIsHoverActive] = React.useState(asOverlay);
	const [isContentPushed, setIsContentPushed] = React.useState(!asOverlay);
	const collapseButton = React.useRef<any>();

	if (!children && !bottomGroup) {
		throw new Error('Sidebar needs to have either one of `children` or `bottomGroup` passed as prop.');
	}

	const onClickPinButton = () => {
		/**
		 * When hover is not active then content is pushed and the sidebar stays
		 */
		const collapseState = isHoverActive ? false : !isCollapsed;
		setIsCollapsed(collapseState);
		setIsHoverActive(false);
		/**
		 * Needed only when content is pushed. e.g. You don't need to push if you don't
		 * have overlay active. Content is pushed by default
		 */
		if (asOverlay) {
			setIsContentPushed(!isContentPushed);
		}
	};

	const onMouseEnter = () => {
		if (!isContentPushed) {
			setIsCollapsed(false);
			setIsHoverActive(true);
		}
	};

	const onMouseLeave = () => {
		if (!isContentPushed) {
			setIsCollapsed(true);
			setIsHoverActive(false);
		}
	};

	useDidUpdateEffect(() => {
		if (collapseButton.current) {
			// @ts-ignore
			Array.from(collapseButton.current.childNodes)[0]?.focus();
		}
		onIsCollapsedChange && onIsCollapsedChange(isCollapsed);
	}, [isCollapsed]);

	/**
	 * To create space for Pin button
	 */
	const sidebarContainerHeight = { height: asOverlay ? 'calc(100% - 58px)' : '100%' };
	const parentClassName = isContentPushed
		? css(sidebarContainerHeight)
		: css({ position: 'relative', width: '90px', ...sidebarContainerHeight });

	return (
		<SidebarContext.Provider
			value={{
				isCollapsed,
			}}
		>
			<FocusManager direction={ArrowDirection.UpDown} whitelistSelector={"[data-epo='epo-sidebar-item']"}>
				<div data-epo="epo-sidebar" className={parentClassName}>
					<div
						className={
							css({
								...STYLES.CONTAINER,
								width: isCollapsed ? 'auto' : widthExpanded,
								position: 'relative',
								overflow: 'visible',
								boxShadow:
									isCollapsed && isHoverActive ? '0px 16px 32px rgba(69, 90, 100, 0.3)' : 'none',
							}) + ` ${className || ''}	`
						}
						onMouseEnter={onMouseEnter}
						onMouseLeave={onMouseLeave}
						{...restWithoutClassName}
					>
						{!asOverlay && !hideCollapseButton && collapseButtonPlacement === 'top' && (
							<div ref={collapseButton} className={css(STYLES.COLLAPSE_BUTTON_CONTAINER)}>
								<SidebarItem
									as="button"
									icon={isCollapsed && isHoverActive ? 'navigate_next' : 'navigate_before'}
									icononly={isCollapsed?.toString()}
									onClick={() => {
										setIsCollapsed(!isCollapsed);
										setIsHoverActive(false);
									}}
									aria-pressed={isCollapsed}
									aria-label="collapse"
									data-epo="epo-sidebar-collapse"
								>
									{isCollapsed && isHoverActive ? 'Expand' : 'Collapse'}
								</SidebarItem>
							</div>
						)}
						<div className={css(STYLES.SCROLLABLE_CONTAINER)}>{children}</div>
						<div className={css(STYLES.LAST_GROUP)}>
							{bottomGroup}
							{!asOverlay && !hideCollapseButton && collapseButtonPlacement === 'bottom' && (
								<div ref={collapseButton} className={css(STYLES.COLLAPSE_BUTTON_CONTAINER)}>
									<SidebarItem
										as="button"
										icon={isHoverActive || isCollapsed ? 'navigate_next' : 'navigate_before'}
										icononly={isCollapsed?.toString()}
										onClick={onClickPinButton}
										aria-pressed={isCollapsed}
										aria-label="collapse"
										data-epo="epo-sidebar-collapse"
									>
										{isCollapsed ? 'Expand' : 'Collapse'}
									</SidebarItem>
								</div>
							)}
						</div>
					</div>
				</div>
				{asOverlay ? (
					<button
						className={css({
							width: isContentPushed ? '100%' : '90px',
							backgroundColor: 'var(--epods--color-bg)',
							height: '32px',
							display: 'flex',
							alignItems: 'center',
							justifyContent: isContentPushed ? 'flex-end' : 'flex-start',
							outline: '1px solid var(--epods--border-color-separator)',
							borderTopWidth: '1px',
							borderRightWidth: '1px',
							borderBottomWidth: '1px',
							borderLeftWidth: '1px',
							borderTopStyle: 'solid',
							borderRightStyle: 'solid',
							borderBottomStyle: 'solid',
							borderLeftStyle: 'solid',
							borderTopColor: 'var(--epods--border-color-separator)',
							borderRightColor: 'var(--epods--border-color-separator)',
							borderBottomColor: 'var(--epods--border-color-separator)',
							borderLeftColor: 'var(--epods--border-color-separator)',
							...paddingSize('28px', '28px', '28px', '28px'),
						})}
						onClick={onClickPinButton}
						onMouseEnter={onMouseEnter}
						onMouseLeave={onMouseLeave}
					>
						<MIcon
							icon={isContentPushed ? 'keyboard_arrow_left' : 'keyboard_arrow_right'}
							color="var(--epods--color-text-primary)"
							size="24px"
						/>
					</button>
				) : (
					<span></span>
				)}
			</FocusManager>
		</SidebarContext.Provider>
	);
};
