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
	widthExpanded = '38rem',
	collapseButtonPlacement = 'bottom',
	hideCollapseButton = false,
	...rest
}) => {
	const [css] = useStyletron();
	const { className, ...restWithoutClassName } = rest;
	const [isCollapsed, setIsCollapsed] = React.useState(defaultIsCollapsed);
	const [isHoverActive, setIsHoverActive] = React.useState(false);
	const collapseButton = React.useRef<any>();

	let abc = { position: 'absolute' };
	// if (position) {
	// 	position = { position: 'absolute' };
	// }

	if (!children && !bottomGroup) {
		throw new Error('Sidebar needs to have either one of `children` or `bottomGroup` passed as prop.');
	}

	useDidUpdateEffect(() => {
		if (collapseButton.current) {
			// @ts-ignore
			Array.from(collapseButton.current.childNodes)[0]?.focus();
		}
		onIsCollapsedChange && onIsCollapsedChange(isCollapsed);
	}, [isCollapsed]);

	/**
	 * cacl
	 */

	return (
		<SidebarContext.Provider
			value={{
				isCollapsed,
			}}
		>
			<FocusManager direction={ArrowDirection.UpDown} whitelistSelector={"[data-epo='epo-sidebar-item']"}>
				<div
					data-epo="epo-sidebar"
					className={
						css({
							...STYLES.CONTAINER,
							width: isCollapsed ? 'auto' : widthExpanded,
							zIndex: 9999,
							position: 'relative',
							// position: isHoverActive ? 'absolute' : 'static',
						}) + ` ${className || ''}	`
					}
					onMouseEnter={() => {
						setIsCollapsed(false);
						setIsHoverActive(true);
					}}
					onMouseLeave={() => {
						setIsCollapsed(true);
						setIsHoverActive(false);
					}}
					{...restWithoutClassName}
				>
					{!hideCollapseButton && collapseButtonPlacement === 'top' && (
						<div ref={collapseButton} className={css(STYLES.COLLAPSE_BUTTON_CONTAINER)}>
							<SidebarItem
								as="button"
								icon={isCollapsed ? 'navigate_next' : 'navigate_before'}
								icononly={isCollapsed?.toString()}
								onClick={() => {
									setIsCollapsed(!isCollapsed);
									setIsHoverActive(false);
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
									as="button"
									icon={isCollapsed ? 'navigate_next' : 'navigate_before'}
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
					</div>
				</div>
			</FocusManager>
		</SidebarContext.Provider>
	);
};
