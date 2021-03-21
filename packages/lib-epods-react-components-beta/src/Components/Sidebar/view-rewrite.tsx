import React from 'react';
import { styled } from 'baseui';
import { useStyletron } from 'baseui';
import { Theme } from '../../Themes/themeProvider/ThemeProvider';
import { MIcon } from '../Icon';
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

const StyledSidebarItem = styled<SidebarItem, 'a', typeof Theme>('a', itemStyles);
const StyledSidebarItemAsButton = styled<SidebarItem, 'button', typeof Theme>('button', itemStyles);

export const SidebarItem: ComponentWithAs<any, SidebarItem> = ({ as = 'a', icon, isActive, children, ...rest }) => {
	const [css] = useStyletron();
	const { isCollapsed } = React.useContext(SidebarContext);
	const Component: StyletronComponent<any> =
		as === 'a'
			? StyledSidebarItem
			: as === 'button'
			? StyledSidebarItemAsButton
			: styled<SidebarItem, any, typeof Theme>(as, itemStyles);

	const item = (
		<Component
			icon={icon}
			isActive={isActive}
			iconOnly={isCollapsed}
			{...(isActive ? { 'aria-current': 'location' } : {})}
			{...rest}
		>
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

	if (isCollapsed) {
		return (
			<Tooltip content={children} position="right">
				{item}
			</Tooltip>
		);
	}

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
	const [css] = useStyletron();
	const [isCollapsed, setIsCollapsed] = React.useState(defaultIsCollapsed);

	if (!children && !bottomGroup) {
		throw new Error('Sidebar needs to have either one of `children` or `bottomGroup` passed as prop.');
	}

	return (
		<SidebarContext.Provider value={{ isCollapsed }}>
			<div className={css(STYLES.CONTAINER)} {...rest}>
				{children}
				<div className={css(STYLES.LAST_GROUP)}>
					{bottomGroup}
					<div className={css(STYLES.COLLAPSE_BUTTON_CONTAINER)}>
						<SidebarItem
							as="button"
							icon={isCollapsed ? 'navigate_next' : 'navigate_before'}
							iconOnly={isCollapsed}
							onClick={() => setIsCollapsed(!isCollapsed)}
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
