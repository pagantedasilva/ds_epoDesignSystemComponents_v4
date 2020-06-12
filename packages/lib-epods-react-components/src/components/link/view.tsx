import React from 'react';
import { linkBaseStyle, linkSideBarStyle, linkBaseStyleDisabled } from './styles';
import { StyledLink as LinkBW } from 'baseui/link';
import { ThemeProvider } from 'baseui';
import { Provider as StyletronProvider } from 'styletron-react';
import { Icon } from '../icon';
import { Theme } from '../../themes/epo/ThemeProvider';
import { Tooltip } from '../tooltip';
import { withPermissionsProps } from '../../hoc';
import { IDummyProps } from './types';
import { NavLink } from 'react-router-dom';

type EpoType = IDummyProps & withPermissionsProps;

const View = (props: EpoType) => {
	const { allowed, displayMode, ...rest } = props;
	const LinkComponent = () => {
		if (allowed === false) {
			return (
				<ThemeProvider theme={Theme}>
					{!props.tooltip &&
						(props.navLink ? (
							<NavLink {...props.navLink}>{props.navLink.label}</NavLink>
						) : (
							<LinkBW
								key={'epolk-01-' + Date.now()}
								href={props.url}
								$style={linkBaseStyleDisabled}
								id={props.id}
								tabIndex={0}
								onClick={''}
							>
								{props.iconBefore && <Icon icon={props.iconBefore} />}
								{props.label ? props.label : props.children}
								{props.iconAfter && <Icon icon={props.iconAfter} />}
							</LinkBW>
						))}
					{props.tooltip &&
						(props.navLink ? (
							<NavLink {...props.navLink}>{props.navLink.label}</NavLink>
						) : (
							<Tooltip key={'epottlk-01-' + Date.now()} {...props.tooltip}>
								<LinkBW
									key={'epolk-02-' + Date.now()}
									href={props.url}
									$style={linkBaseStyleDisabled}
									id={props.id}
									tabIndex={0}
									onClick={''}
								>
									{props.iconBefore && <Icon icon={props.iconBefore} />}
									{props.label ? props.label : props.children}
									{props.iconAfter && <Icon icon={props.iconAfter} />}
								</LinkBW>
							</Tooltip>
						))}
				</ThemeProvider>
			);
		} else {
			return (
				<ThemeProvider theme={Theme}>
					{!props.tooltip &&
						(props.navLink ? (
							<NavLink {...props.navLink}>{props.navLink.label}</NavLink>
						) : (
							<LinkBW
								key={'epolk-01-' + Date.now()}
								href={props.url}
								$style={props.for === 'sideBar' ? linkSideBarStyle(props.collapsed) : linkBaseStyle}
								id={props.id}
								tabIndex={0}
								onClick={props.onClick}
							>
								{props.iconBefore && <Icon icon={props.iconBefore} />}
								{props.label ? props.label : props.children}
								{props.iconAfter && <Icon icon={props.iconAfter} />}
							</LinkBW>
						))}
					{props.tooltip &&
						(props.navLink ? (
							<NavLink {...props.navLink}>{props.navLink.label}</NavLink>
						) : (
							<Tooltip key={'epottlk-01-' + Date.now()} {...props.tooltip}>
								<LinkBW
									key={'epolk-02-' + Date.now()}
									href={props.url}
									$style={props.for === 'sideBar' ? linkSideBarStyle(props.collapsed) : linkBaseStyle}
									id={props.id}
									tabIndex={0}
									onClick={props.onClick}
								>
									{props.iconBefore && <Icon icon={props.iconBefore} />}
									{props.label ? props.label : props.children}
									{props.iconAfter && <Icon icon={props.iconAfter} />}
								</LinkBW>
							</Tooltip>
						))}
				</ThemeProvider>
			);
		}
	};

	return (
		<>
			{props.engine ? (
				allowed === false && props.displayMode === 1 ? null : (
					<StyletronProvider value={props.engine}>
						<LinkComponent />
					</StyletronProvider>
				)
			) : allowed === false && props.displayMode === 1 ? null : (
				<LinkComponent />
			)}
		</>
	);
};

export default View;
