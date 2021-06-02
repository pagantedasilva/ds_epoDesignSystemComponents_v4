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
	// const elementContainer = React.useRef<HTMLDivElement | null>(null);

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
			// // TODO: we should be using a tooltip, but meanwhile, this
			// // provides some help for mouse users.
			{...props} // {...(isCollapsed ? { title: children } : {})}
			{...rest}
		>
			{icon ? (
				<MIcon
					icon={icon}
					className={css({
						...STYLES.ICON,
						...(isCollapsed ? {} : STYLES.ICON_WITH_TEXT),
					})}
				/>
			) : null}

			<span className={css(STYLES.LABEL)} hidden={isCollapsible ? isCollapsed : false}>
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
				// triggerType={TRIGGER_TYPE.hover}
				position="right"
				//showArrow
				// mountNode={elementContainer.current ?? undefined}
			>
				<div>
					<Item />
				</div>
			</StatefulTooltip>
		);
	}

	return <Item />;
};

const SidebarContext = React.createContext({ isCollapsed: false });

function useDidUpdateEffect(fn: Function, inputs: Array<any>) {
	const didMountRef = React.useRef(false);

	React.useEffect(() => {
		if (didMountRef.current) fn();
		else didMountRef.current = true;
	}, inputs);
}

export const CustomSidebar: React.FC<IDummyProps> = ({
	defaultIsCollapsed = true,
	bottomGroup,
	children,
	onIsCollapsedChange,
	widthExpanded = '380px',
	collapseButtonPlacement = 'bottom',
	...rest
}) => {
	const [css] = useStyletron();
	const [isCollapsed, setIsCollapsed] = React.useState(defaultIsCollapsed);
	const collapseButton = React.useRef<any>();

	if (!children && !bottomGroup) {
		throw new Error('Sidebar needs to have either one of `children` or `bottomGroup` passed as prop.');
	}

	useDidUpdateEffect(() => {
		if (collapseButton.current) {
			// @ts-ignore
			Array.from(collapseButton.current.childNodes)[0]?.focus();
		}
		// console.log('isCollapsed changed');
		onIsCollapsedChange && onIsCollapsedChange(isCollapsed);
	}, [isCollapsed]);

	return (
		<SidebarContext.Provider value={{ isCollapsed }}>
			<div className={css({ ...STYLES.CONTAINER, width: isCollapsed ? 'auto' : widthExpanded })} {...rest}>
				{collapseButtonPlacement == 'top' && (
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
						>
							{isCollapsed ? 'Expand' : 'Collapse'}
						</SidebarItem>
					</div>
				)}
				<div className={css(STYLES.SCROLLABLE_CONTAINER)}>{children}</div>
				<div className={css(STYLES.LAST_GROUP)}>
					{bottomGroup}
					{collapseButtonPlacement == 'bottom' && (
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
							>
								{isCollapsed ? 'Expand' : 'Collapse'}
							</SidebarItem>
						</div>
					)}
				</div>
			</div>
		</SidebarContext.Provider>
	);
};
