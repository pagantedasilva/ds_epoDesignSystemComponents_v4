import React from 'react';
import {
	linkBaseStyle,
	linkSideBarStyle,
	linkBaseStyleDisabled,
	labelLinkSidebar,
	containerLinkSidebarExpanded,
} from './styles';
import { StyledLink as LinkBW } from 'baseui/link';
import { ThemeProvider } from 'baseui';
import { Provider as StyletronProvider } from 'styletron-react';
import { Icon } from '../icon';
import { Theme } from '../../themes/epo/ThemeProvider';
import { Tooltip } from '../tooltip';
import { withPermissionsProps } from '../../hoc';
import { IDummyProps, IOpenInterface } from './types';

type EpoType = IDummyProps & withPermissionsProps;

// TODO: Review all component conditions and boilerplate code.

const View = (props: EpoType & IOpenInterface) => {
	const { allowed, iconColor = 'var(--epods--color-brand-blue)' } = props;
	const LinkComponent = () => {
		if (allowed === false) {
			return (
				<ThemeProvider theme={Theme}>
					{!props.tooltip &&
						(props.navLink ? (
							// TODO: recover conditional router, check depenendencies, do we want add react-router as a peer-dependency for the developers?
							// <NavLink {...props.navLink}>{props.navLink.label}</NavLink>
							<></>
						) : (
							<LinkBW
								key={1} // TODO: is it really neccessary?
								href={props.url}
								target={props.target}
								$style={linkBaseStyleDisabled}
								id={props.id}
								tabIndex={0}
								onClick={props.onClick}
								title={props.title || props.label || ''}
							>
								{props.iconBefore && <Icon for={props.for} icon={props.iconBefore} color={iconColor} />}
								{props.label ? props.label : props.children}
								{props.iconAfter && <Icon icon={props.iconAfter} color={iconColor} />}
							</LinkBW>
						))}
					{props.tooltip &&
						(props.navLink ? (
							// TODO: recover conditional router, check depenendencies, do we want add react-router as a peer-dependency for the developers?
							// <NavLink {...props.navLink}>{props.navLink.label}</NavLink>
							<></>
						) : (
							<Tooltip key={2} {...props.tooltip}>
								<LinkBW
									key={25}
									href={props.url}
									target={props.target}
									$style={linkBaseStyleDisabled}
									id={props.id}
									tabIndex={0}
									onClick={props.onClick}
									title={props.title || props.label || ''}
								>
									{props.iconBefore && (
										<Icon
											for={props.for}
											icon={props.iconBefore}
											color="var(--epods--color-brand-blue)"
										/>
									)}
									{props.label ? props.label : props.children}
									{props.iconAfter && (
										<Icon icon={props.iconAfter} color="var(--epods--color-brand-blue)" />
									)}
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
							// TODO: recover conditional router, check depenendencies, do we want add react-router as a peer-dependency for the developers?
							// <NavLink {...props.navLink}>{props.navLink.label}</NavLink>
							<></>
						) : (
							<LinkBW
								key={1}
								href={props.url}
								target={props.target}
								$style={props.for === 'sideBar' ? linkSideBarStyle(props.collapsed) : linkBaseStyle}
								id={props.id}
								tabIndex={0}
								onClick={props.onClick}
								title={props.title || props.label || ''}
							>
								<div
									style={
										props.for === 'sideBar' && props.collapsed
											? containerLinkSidebarExpanded()
											: undefined
									}
								>
									{props.iconBefore && (
										<Icon
											for={props.for}
											size={props.for === 'sideBar' ? 'var(--epods--icon-size-sidebar)' : null}
											icon={props.iconBefore}
											color={iconColor}
										/>
									)}
									<div style={props.for === 'sideBar' ? labelLinkSidebar() : undefined}>
										{props.label ? props.label : props.children}
									</div>
									{props.iconAfter && (
										<Icon icon={props.iconAfter} color="var(--epods--color-brand-blue)" />
									)}
								</div>
							</LinkBW>
						))}
					{props.tooltip &&
						(props.navLink ? (
							// TODO: recover conditional router, check depenendencies, do we want add react-router as a peer-dependency for the developers?
							// <NavLink {...props.navLink}>{props.navLink.label}</NavLink>
							<></>
						) : (
							<Tooltip key={2} {...props.tooltip}>
								<LinkBW
									key={25}
									href={props.url}
									target={props.target}
									$style={props.for === 'sideBar' ? linkSideBarStyle(props.collapsed) : linkBaseStyle}
									id={props.id}
									tabIndex={0}
									onClick={props.onClick}
									title={props.title || props.label || ''}
								>
									<div
										style={
											props.for === 'sideBar' && props.collapsed
												? containerLinkSidebarExpanded()
												: undefined
										}
									>
										{props.iconBefore && (
											<Icon
												for={props.for}
												size={
													props.for === 'sideBar' ? 'var(--epods--icon-size-sidebar)' : null
												}
												icon={props.iconBefore}
												color={iconColor}
											/>
										)}
										<div style={props.for === 'sideBar' ? labelLinkSidebar() : undefined}>
											{props.label ? props.label : props.children}
										</div>
										{props.iconAfter && (
											<Icon icon={props.iconAfter} color="var(--epods--color-brand-blue)" />
										)}
									</div>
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
