import React from 'react';
import { StyledLink as LinkBW } from 'baseui/link';
import { ThemeProvider } from 'baseui';
import { Provider as StyletronProvider } from 'styletron-react';
import { Theme } from '../../themes/epo/ThemeProvider';
import { withPermissionsProps } from '../../hoc';
import { Icon } from '../icon';
import { Tooltip } from '../tooltip';
import { IDummyProps } from './types';
import { linkBaseStyle, linkSideBarStyle, linkBaseStyleDisabled } from './styles';

type EpoType = IDummyProps & withPermissionsProps;

const View = (props: EpoType) => {
	const { allowed } = props;
	const LinkComponent = () => {
		if (allowed === false) {
			return (
				<ThemeProvider theme={Theme}>
					{!props.tooltip &&
						(props.navLink ? (
							// TODO: if we not use NavLink property, remove
							// <NavLink {...props.navLink}>{props.navLink.label}</NavLink>
							<></>
						) : (
							<LinkBW
								key={1} // TODO: is it really neccessary?
								href={props.url}
								$style={linkBaseStyleDisabled}
								id={props.id}
								tabIndex={0}
								onClick={props.onClick}
							>
								{props.iconBefore && (
									<Icon icon={props.iconBefore} color="var(--epods--color-brand-blue)" />
								)}
								{props.label ? props.label : props.children}
								{props.iconAfter && (
									<Icon icon={props.iconAfter} color="var(--epods--color-brand-blue)" />
								)}
							</LinkBW>
						))}
					{props.tooltip &&
						(props.navLink ? (
							// TODO: if we not use NavLink property, remove
							// <NavLink {...props.navLink}>{props.navLink.label}</NavLink>
							<></>
						) : (
							<Tooltip key={2} {...props.tooltip}>
								<LinkBW
									key={25}
									href={props.url}
									$style={linkBaseStyleDisabled}
									id={props.id}
									tabIndex={0}
									onClick={props.onClick}
								>
									{props.iconBefore && (
										<Icon icon={props.iconBefore} color="var(--epods--color-brand-blue)" />
									)}{' '}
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
							// TODO: if we not use NavLink property, remove
							// <NavLink {...props.navLink}>{props.navLink.label}</NavLink>
							<></>
						) : (
							<LinkBW
								key={1}
								href={props.url}
								$style={props.for === 'sideBar' ? linkSideBarStyle(props.collapsed) : linkBaseStyle}
								id={props.id}
								tabIndex={0}
								onClick={props.onClick}
							>
								{props.iconBefore && (
									<Icon icon={props.iconBefore} color="var(--epods--color-brand-blue)" />
								)}
								{props.label ? props.label : props.children}
								{props.iconAfter && (
									<Icon icon={props.iconAfter} color="var(--epods--color-brand-blue)" />
								)}
							</LinkBW>
						))}
					{props.tooltip &&
						(props.navLink ? (
							// TODO: if we not use NavLink property, remove
							// <NavLink {...props.navLink}>{props.navLink.label}</NavLink>
							<></>
						) : (
							<Tooltip key={2} {...props.tooltip}>
								<LinkBW
									key={25}
									href={props.url}
									$style={props.for === 'sideBar' ? linkSideBarStyle(props.collapsed) : linkBaseStyle}
									id={props.id}
									tabIndex={0}
									onClick={props.onClick}
								>
									{props.iconBefore && (
										<Icon icon={props.iconBefore} color="var(--epods--color-brand-blue)" />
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
