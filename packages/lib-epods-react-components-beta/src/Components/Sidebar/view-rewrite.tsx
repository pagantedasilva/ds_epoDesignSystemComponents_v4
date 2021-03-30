import React from 'react';
import { styled } from 'baseui';
import { useStyletron } from 'baseui';
import { Theme } from '../../Themes/themeProvider/ThemeProvider';
import { MIcon } from '../Icon';
<<<<<<< HEAD
import { StyletronComponent } from 'styletron-react';
import { ComponentWithAs } from '../../Utilities/types/As';
import {
	SidebarGroupProps,
	SidebarItemProps,
} from '.';
import { STYLES, itemStyles } from './styles';
import { IDummyProps } from './types';
import { StatefulTooltip } from '../Tooltip'

export const SidebarGroup: React.FC<SidebarGroupProps> = ({ children, ...rest}) => {
	const [css] = useStyletron();


=======
import { ColorPalette } from '../../Themes/base/colorPalette';
import { StyleObject, StyletronComponent } from 'styletron-react';
import { ComponentWithAs, As } from '../../Utilities/types/As';
import { SideBarProps } from '.';
import { focusRing } from '../../Themes/base/focusRing';
import { StatefulTooltip as Tooltip } from '../Tooltip';

type SidebarItem = {
	icon: string;
	iconOnly?: boolean;
	isActive?: boolean;
};

function itemStyles({ icon, isActive, $theme, iconOnly }: SidebarItem & { $theme: typeof Theme }): StyleObject {
	return {
		// Override button default styles
		borderRadius: 0,
		borderLeft: 0,
		borderTop: 0,
		borderBottom: 0,
		textAlign: 'left',

		width: iconOnly ? undefined : '380px',
		minHeight: '54px',

		paddingTop: $theme.sizing.scale600,
		paddingBottom: $theme.sizing.scale600,
		borderRightStyle: 'solid',
		borderRightWidth: 2,

		paddingRight: iconOnly ? $theme.sizing.scale1200 : $theme.sizing.scale700,
		paddingLeft: $theme.sizing.scale1200,

		cursor: 'pointer',
		display: 'flex',
		alignItems: 'center',
		backgroundColor: isActive ? ColorPalette.blue50 : 'transparent',
		borderRightColor: isActive ? ColorPalette.blueA100 : 'transparent',
		fontSize: 18,
		fontFamily: 'var(--epods--font-secondary-semibold)',
		fontWeight: 'normal',
		lineHeight: 24 / 18,

		':hover': {
			textDecoration: 'none',
			backgroundColor: isActive ? ColorPalette.blue50 : ColorPalette.blueGrey50,
		},
		':focus': focusRing,
	};
}

type SidebarGroupProps = React.ComponentProps<'nav'> & {
	'aria-label': string;
	children: React.ReactElement<SideBarProps>[] | React.ReactElement<SideBarProps>;
};
export const SidebarGroup: React.FC<SidebarGroupProps> = ({ children, ...rest }) => {
	const [css] = useStyletron();

>>>>>>> 4fbba8f85e29f07d93d37b89fa629fa51a60f846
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

<<<<<<< HEAD
const StyledSidebarItem = styled<SidebarItemProps, 'a', typeof Theme>('a', itemStyles)
const StyledSidebarItemAsButton = styled<SidebarItemProps, 'button', typeof Theme>('button', itemStyles)

export const SidebarItem: ComponentWithAs<any,SidebarItemProps> = ({
	as = 'a',
	hasTooltip = true,
	isCollapsible = true,
	icon,
	isActive,
	children,
	...rest
}) => {
=======
const StyledSidebarItem = styled<SidebarItem, 'a', typeof Theme>('a', itemStyles);
const StyledSidebarItemAsButton = styled<SidebarItem, 'button', typeof Theme>('button', itemStyles);

export const SidebarItem: ComponentWithAs<any, SidebarItem> = ({ as = 'a', icon, isActive, children, ...rest }) => {
>>>>>>> 4fbba8f85e29f07d93d37b89fa629fa51a60f846
	const [css] = useStyletron();
	// const elementContainer = React.useRef<HTMLDivElement | null>(null);
	
	const { isCollapsed } = React.useContext(SidebarContext);
	const Component: StyletronComponent<any> =
<<<<<<< HEAD
		as === 'a' ? StyledSidebarItem
		: as === 'button' ? StyledSidebarItemAsButton
		: styled<SidebarItemProps, any, typeof Theme>(as, itemStyles);
=======
		as === 'a'
			? StyledSidebarItem
			: as === 'button'
			? StyledSidebarItemAsButton
			: styled<SidebarItem, any, typeof Theme>(as, itemStyles);
>>>>>>> 4fbba8f85e29f07d93d37b89fa629fa51a60f846

		const Item: React.FC = (props) => (
		<Component
			// ref={ref}
			icon={icon}
			isActive={isActive}
			iconOnly={isCollapsible ? isCollapsed : false}
			{...(isActive ? { 'aria-current': 'location' } : {})}
			// // TODO: we should be using a tooltip, but meanwhile, this
			// // provides some help for mouse users.
			{...props}	// {...(isCollapsed ? { title: children } : {})}
			{...rest}
		>
<<<<<<< HEAD
			{icon ? (
				<MIcon icon={icon} className={css({
					...STYLES.ICON,
					...(isCollapsed ? {} : STYLES.ICON_WITH_TEXT)
				})}/>
			) : null}
			
			<span
				className={css(STYLES.LABEL)}
				hidden={isCollapsible ? isCollapsed : false}
			>{children}</span>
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
			)
		}
=======
			<MIcon
				icon={icon}
				className={css({
					...STYLES.ICON,
					...(isCollapsed ? {} : STYLES.ICON_WITH_TEXT),
				})}
			/>
			<span
				className={`
					${isCollapsed ? 'sr-only' : ''}
					${css(STYLES.LABEL)}
				`}
			>
				{children}
			</span>
		</Component>
	);
>>>>>>> 4fbba8f85e29f07d93d37b89fa629fa51a60f846

	return <Item />
};

<<<<<<< HEAD



const SidebarContext = React.createContext({ isCollapsed: false });

function useDidUpdateEffect(fn: Function, inputs: Array<any>) {
  const didMountRef = React.useRef(false);

  React.useEffect(() => {
    if (didMountRef.current)
      fn();
    else
      didMountRef.current = true;
  }, inputs);
}

export const CustomSidebar: React.FC<IDummyProps> = ({ defaultIsCollapsed = true, bottomGroup, children, ...rest }) => {
=======
	return item;
};

const STYLES: Record<string, StyleObject> = {
	CONTAINER: {
		display: 'inline-flex',
		borderLeft: `1px solid ${ColorPalette.grey300}`,
		borderRight: `1px solid ${ColorPalette.grey300}`,
		borderBottom: `1px solid ${ColorPalette.grey300}`,
		borderTop: `1px solid ${ColorPalette.grey300}`,
		height: '100vh',
		flexDirection: 'column',
	},
	GROUP_LIST: {
		// unstyled list
		margin: 0,
		padding: 0,
		listStyle: 'none',
	},
	GROUP: {
		// trick to make "fake" borders collapse
		marginTop: '1px',
		outline: `1px solid ${ColorPalette.grey300}`,
	},
	LAST_GROUP: {
		marginTop: 'auto',
	},
	ICON: {
		width: Theme.sizing.scale650,
		height: Theme.sizing.scale650,
		display: 'flex',
		alignItems: 'center',
		justifyContent: 'center',
		color: ColorPalette.blueGrey500,
	},
	ICON_WITH_TEXT: {
		marginRight: Theme.sizing.scale300,
	},
	LABEL: {
		// text overflow ellipsis
		whiteSpace: 'nowrap',
		overflowX: 'hidden',
		textOverflow: 'ellipsis',
		fontFamily: 'inherit',
	},
	COLLAPSE_BUTTON_CONTAINER: {
		// trick to make "fake" borders collapse
		marginTop: '1px',
		outline: `1px solid ${ColorPalette.grey300}`,
	},
};

const SidebarContext = React.createContext({ isCollapsed: false });

export type Props = React.ComponentProps<'div'> & {
	bottomGroup?: React.ReactElement<SidebarGroupProps>;
	children?: React.ReactElement<SidebarGroupProps>[] | React.ReactElement<SidebarGroupProps>;
	defaultIsCollapsed?: boolean;
};
export const CustomSidebar: React.FC<Props> = ({ defaultIsCollapsed = false, bottomGroup, children, ...rest }) => {
>>>>>>> 4fbba8f85e29f07d93d37b89fa629fa51a60f846
	const [css] = useStyletron();
	const [isCollapsed, setIsCollapsed] = React.useState(defaultIsCollapsed);
	const collapseButton = React.useRef<any>();

	if (!children && !bottomGroup) {
		throw new Error('Sidebar needs to have either one of `children` or `bottomGroup` passed as prop.');
	}
<<<<<<< HEAD
	
	useDidUpdateEffect(() => {
		if (collapseButton.current) {
			// @ts-ignore
			Array.from(collapseButton.current.childNodes)[0]?.focus();
		}
		console.log('isCollapsed changed');
	}, [isCollapsed]);
		
=======
>>>>>>> 4fbba8f85e29f07d93d37b89fa629fa51a60f846

	return (
		<SidebarContext.Provider value={{ isCollapsed }}>
			<div className={css(STYLES.CONTAINER)} {...rest}>
				<div className={css(STYLES.SCROLLABLE_CONTAINER)}>
					{children}
				</div>
				<div className={css(STYLES.LAST_GROUP)}>
					{bottomGroup}
					<div ref={collapseButton} className={css(STYLES.COLLAPSE_BUTTON_CONTAINER)}>
						<SidebarItem
							as="button"
							icon={isCollapsed ? 'navigate_next' : 'navigate_before'}
							iconOnly={isCollapsed}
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
				</div>
			</div>
		</SidebarContext.Provider>
	);
};
