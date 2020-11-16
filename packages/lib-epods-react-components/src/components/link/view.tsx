import React from 'react';
import {
	linkBaseStyle,
	linkSideBarStyle,
	linkBaseStyleDisabled,
	labelLinkSidebar,
	containerLinkSidebarExpanded,
} from './styles';
import { StyledLink as LinkBW } from 'baseui/link';
import { BaseProvider } from 'baseui';
import { Provider as StyletronProvider } from 'styletron-react';
import { Icon } from '../icon';
import { Theme } from '../../themes/epo/ThemeProvider';
import { Tooltip } from '../tooltip';
import { withPermissionsProps } from '../../hoc';
import { IDummyProps, IOpenInterface } from './types';

type EpoType = IDummyProps & withPermissionsProps;

// TODO: Review all component conditions and boilerplate code.

const View = (props: EpoType & IOpenInterface) => {
	const { allowed, iconColor = 'var(--epods--color-brand-blue)', iconBefore, iconAfter, ...rest } = props;
	const LinkComponent = () => {
		if (allowed === false) {
			return (
				<BaseProvider theme={Theme}>
					{!props.tooltip &&
						(props.navLink ? (
							// TODO: recover conditional router, check depenendencies, do we want add react-router as a peer-dependency for the developers?
							// <NavLink {...rest.navLink}>{props.navLink.label}</NavLink>
							<></>
						) : (
							<LinkBW
								key={props.key || 1} // TODO: is it really neccessary?
								href={props.url}
								$style={linkBaseStyleDisabled}
								tabIndex={props.tabIndex || 0}
								title={props.title || props.label || ''}
								{...rest}
							>
								{iconBefore && <Icon for={props.for} icon={iconBefore} color={iconColor} />}
								{props.label ? props.label : props.children}
								{iconAfter && <Icon icon={iconAfter} color={iconColor} />}
							</LinkBW>
						))}
					{props.tooltip &&
						(props.navLink ? (
							// TODO: recover conditional router, check depenendencies, do we want add react-router as a peer-dependency for the developers?
							// <NavLink {...rest.navLink}>{props.navLink.label}</NavLink>
							<></>
						) : (
							<Tooltip key={2} {...rest.tooltip}>
								<LinkBW
									href={props.url}
									$style={linkBaseStyleDisabled}
									key={props.key || 25}
									tabIndex={props.tabIndex || 0}
									title={props.title || props.label || ''}
									{...rest}
								>
									{iconBefore && (
										<Icon
											for={props.for}
											icon={iconBefore}
											color="var(--epods--color-brand-blue)"
										/>
									)}
									{props.label ? props.label : props.children}
									{iconAfter && <Icon icon={iconAfter} color="var(--epods--color-brand-blue)" />}
								</LinkBW>
							</Tooltip>
						))}
				</BaseProvider>
			);
		} else {
			return (
				<BaseProvider theme={Theme}>
					{!props.tooltip &&
						(props.navLink ? (
							// TODO: recover conditional router, check depenendencies, do we want add react-router as a peer-dependency for the developers?
							// <NavLink {...rest.navLink}>{props.navLink.label}</NavLink>
							<></>
						) : (
							<LinkBW
								key={props.key || 1}
								href={props.url}
								$style={props.for === 'sideBar' ? linkSideBarStyle(props.collapsed) : linkBaseStyle}
								tabIndex={props.tabIndex || 0}
								title={props.title || props.label || ''}
								{...rest}
							>
								<div
									style={
										props.for === 'sideBar' && props.collapsed
											? containerLinkSidebarExpanded()
											: undefined
									}
								>
									{iconBefore && (
										<Icon
											for={props.for}
											size={props.for === 'sideBar' ? 'var(--epods--icon-size-sidebar)' : null}
											icon={iconBefore}
											color={iconColor}
										/>
									)}
									<div style={props.for === 'sideBar' ? labelLinkSidebar() : undefined}>
										{props.label ? props.label : props.children}
									</div>
									{iconAfter && <Icon icon={iconAfter} color="var(--epods--color-brand-blue)" />}
								</div>
							</LinkBW>
						))}
					{props.tooltip &&
						(props.navLink ? (
							// TODO: recover conditional router, check depenendencies, do we want add react-router as a peer-dependency for the developers?
							// <NavLink {...rest.navLink}>{props.navLink.label}</NavLink>
							<></>
						) : (
							<Tooltip key={2} {...rest.tooltip}>
								<LinkBW
									key={props.key || 25}
									href={props.url}
									$style={props.for === 'sideBar' ? linkSideBarStyle(props.collapsed) : linkBaseStyle}
									tabIndex={props.tabIndex || 0}
									title={props.title || props.label || ''}
									{...rest}
								>
									<div
										style={
											props.for === 'sideBar' && props.collapsed
												? containerLinkSidebarExpanded()
												: undefined
										}
									>
										{iconBefore && (
											<Icon
												for={props.for}
												size={
													props.for === 'sideBar' ? 'var(--epods--icon-size-sidebar)' : null
												}
												icon={iconBefore}
												color={iconColor}
											/>
										)}
										<div style={props.for === 'sideBar' ? labelLinkSidebar() : undefined}>
											{props.label ? props.label : props.children}
										</div>
										{iconAfter && <Icon icon={iconAfter} color="var(--epods--color-brand-blue)" />}
									</div>
								</LinkBW>
							</Tooltip>
						))}
				</BaseProvider>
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
