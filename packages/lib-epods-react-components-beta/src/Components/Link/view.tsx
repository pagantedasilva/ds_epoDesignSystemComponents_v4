import React from 'react';
import {
	linkSideBarStyle,
	LinkLabelContructor,
	LinkLabel,
	linkBaseStyles,
	iconStyles,
	linkLabelText,
	linkDisabled,
} from './styles';
import { StyledLink } from 'baseui/link';
import { useStyletron } from 'baseui';
import { withPermissionsProps } from '../../Utilities/hoc';
import { IDummyProps } from './types';
import { StyleObject } from 'styletron-react';
import { Theme } from '../../Themes/themeProvider/ThemeProvider';
import { Root } from 'baseui/toast';

type EpoType = IDummyProps & withPermissionsProps;

// TODO: 
/* props.navLink ? (
	// TODO: recover conditional router, check dependencies, do we want add react-router as a peer-dependency for the developers?
	// <NavLink {...rest.navLink}>{props.navLink.label}</NavLink>
*/

export const View = (props: EpoType ) => {
	const { allowed, displayMode, collapsed, htmlFor, iconAfter, iconBefore, ...rest } = props;
	const [css, theme]: any = useStyletron();

	return (
		<StyledLink
			style={linkBaseStyles}
			key={props.key || 1}
			href={props.url}
			tabIndex={props.tabIndex || 0}
			title={props.title || props.label || ''}
			className={
				htmlFor === 'sideBar' ? css(linkSideBarStyle(collapsed as boolean) as StyleObject) : css(linkBaseStyles)
			}
			overrides={{
				Root: {
					props: {
						'data-epo': 'epo-link'
					}
				}
			}}
			{...rest}
		>
			{/* //REVIEW: disabled state in links is not recommended */}
			<span
				aria-disabled={props.disabled}
				className={`${css(LinkLabelContructor(props))} ${props.disabled ? css(linkDisabled(Theme)) : ''} ${props.iconBefore ? css({verticalAlign: 'sub'}) : ''}`}
			>
				<LinkLabel>
					{props.iconBefore && (
						<i className={`${'material-icons'} ${css(iconStyles(props))}`}>
							{props.iconBefore}
						</i>
					)}
					<div className={css(linkLabelText(Theme))}>
						{props.label ? props.label : props.children}
					</div>
					{props.iconAfter && (
						<i className={`${'material-icons'} ${css(iconStyles(props))}`}>
							{props.iconAfter}
						</i>
					)}
				</LinkLabel>
			</span>
		</StyledLink>
	);
};


