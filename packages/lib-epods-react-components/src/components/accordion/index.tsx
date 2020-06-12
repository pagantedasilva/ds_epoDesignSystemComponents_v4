import React from 'react';

import { ThemeProvider } from 'baseui';
import { Provider as StyletronProvider } from 'styletron-react';
import { Theme } from '../../themes/epo/index';
import { Icon } from '../icon/index';
import { Button } from '../button';
import { Accordion as AccordionBW, Panel as PanelBW, StatefulPanel } from 'baseui/accordion';
import { IPanel } from './IPanel';
import { IDecoupledPanel } from './IDecoupledPanel';
import { IAccordion } from './IAccordion';
import { withPermissions, withPermissionsProps } from '../../hoc';

type EpoType = IPanel & withPermissionsProps;

export const EpoPanel = (props: EpoType) => {
	const subChildren = props.engine ? props.children.props.children : props.children;

	const panelToggleIconOverrides = (status: any) => {
		return {
			component: () => {
				return (
					<div style={{ position: 'absolute', left: '8px' }}>
						<Icon icon={!status ? 'keyboard_arrow_right' : 'keyboard_arrow_down'} for="button" />
					</div>
				);
			},
		};
	};

	const panelPanelConatinerStyles = {
		style: {
			marginLeft: '0',
			borderStyle: 'solid',
			borderWidth: '1px',
			borderColor: '#c0c5c7',
		},
	};

	// const panelHeaderStyles = {
	// 	style: {
	// 		boxShadow: '0px 4px 6px -6px black',
	// 		justifyContent: 'start',
	// 		paddingLeft: '40px',
	// 		position: 'relative',
	// 		fontSize: 'var(--epods--font-size-h5',
	// 	},
	// };

	const panelContentStyles = (status: any) => {
		return {
			style: {
				paddingTop: status ? 'var(--epods--space-inset-m)' : '0',
				paddingright: status ? 'var(--epods--space-inset-m)' : '0',
				paddingBottom: status ? 'var(--epods--space-inset-m)' : '0',
				paddingLeft: status ? 'var(--epods--space-inset-m)' : '0',
				transitionDuration: '0s',
				backgroundColor: '#f6f6f6',
				fontFamily: 'var(--epods--font-secondary)',
				fontSize: 'var(--epods--font-size-p)',
			},
		};
	};

	const [status, setStatus] = React.useState(props.expanded);

	const handleClick = () => {
		setStatus(!status);
	};

	const { allowed, displayMode, denied, ...rest } = props;

	return (
		<>
			{props.engine ? (
				<StyletronProvider value={props.engine}>
					<StatefulPanel
						{...props}
						initialState={props.expanded ? { expanded: true } : { expanded: false }}
						onClick={() => handleClick()}
						overrides={{
							PanelContainer: panelPanelConatinerStyles,
							Header: {
								style: {
									boxShadow: '0px 4px 6px -6px black',
									justifyContent: 'start',
									paddingLeft: '40px',
									position: 'relative',
									fontSize: 'var(--epods--font-size-h4)',
								},
							},
							ToggleIcon: panelToggleIconOverrides(status),
							Content: panelContentStyles(status),
						}}
					>
						{subChildren}

						{props.action && props.onAction && (
							<footer style={{ paddingTop: 'var(--epods--space-inset-m)', textAlign: 'right' }}>
								<Button
									allowed={allowed}
									denied={denied}
									displayMode={displayMode}
									theme="primary"
									onClick={(e: any) =>
										allowed === false ? null : props.onAction && props.onAction(e)
									}
								>
									{props.action}
								</Button>
							</footer>
						)}
					</StatefulPanel>
				</StyletronProvider>
			) : (
				<StatefulPanel
					{...props}
					initialState={props.expanded ? { expanded: true } : { expanded: false }}
					onClick={() => handleClick()}
					overrides={{
						PanelContainer: panelPanelConatinerStyles,
						Header: {
							style: {
								boxShadow: '0px 4px 6px -6px black',
								justifyContent: 'start',
								paddingLeft: '40px',
								position: 'relative',
								fontSize: 'var(--epods--font-size-h4)',
							},
						},
						ToggleIcon: panelToggleIconOverrides(status),
						Content: panelContentStyles(status),
					}}
				>
					{subChildren}

					{props.action && props.onAction && (
						<footer style={{ paddingTop: 'var(--epods--space-inset-m)', textAlign: 'right' }}>
							<Button
								allowed={allowed}
								denied={denied}
								displayMode={displayMode}
								theme="primary"
								onClick={(e: any) => allowed && props.onAction && props.onAction(e)}
							>
								{props.action}
							</Button>
						</footer>
					)}
				</StatefulPanel>
			)}
		</>
	);
};

type EpoDType = IDecoupledPanel & withPermissionsProps;

export const EpoDecoupledPanel = (props: EpoDType & withPermissionsProps) => {
	const subChildren = props.engine ? props.children.props.children : props.children;

	const toggleIconOverrides = {
		component: () => {
			return (
				<div style={{ position: 'absolute', left: '12px' }}>
					<Icon icon={props.expanded ? 'keyboard_arrow_right' : 'keyboard_arrow_down'} for="button" />
				</div>
			);
		},
	};

	const decoupledPanelPanelContainerStyles = () => {
		return {
			marginLeft: '0',
			borderStyle: 'solid',
			borderWidth: '1px',
			borderColor: '#c0c5c7',
		};
	};
	const decoupledPanelPanelContainerCoverStyles = () => {
		return {
			position: 'absolute',
			zIndex: 2,
			marginLeft: '0',
			borderStyle: 'solid',
			borderWidth: '1px',
			borderColor: '#c0c5c7',
		};
	};

	const decoupledPanelContentStyles = (props: any) => {
		return {
			style: {
				backgroundColor: '#f6f6f6',
				fontFamily: 'var(--epods--font-secondary)',
				fontSize: 'var(--epods--font-size-p)',
				paddingTop: props.expanded ? 'var(--epods--space-inset-m)' : '0',
				paddingright: props.expanded ? 'var(--epods--space-inset-m)' : '0',
				paddingBottom: props.expanded ? 'var(--epods--space-inset-m)' : '0',
				paddingLeft: props.expanded ? 'var(--epods--space-inset-m)' : '0',
				transitionDuration: '0s',
			},
		};
	};

	const { allowed, displayMode, denied, ...rest } = props;

	return (
		<>
			{props.engine ? (
				<StyletronProvider value={props.engine}>
					<ul style={{ position: 'relative', margin: '0', padding: '0' }}>
						<PanelBW
							expanded={props.expanded}
							overrides={{
								PanelContainer: {
									style: props.cover
										? decoupledPanelPanelContainerCoverStyles
										: decoupledPanelPanelContainerStyles,
								},
								Header: { style: { display: 'none' } },
								ToggleIcon: toggleIconOverrides,
								Content: decoupledPanelContentStyles(props),
							}}
						>
							{subChildren}

							{props.action && props.onAction && (
								<footer style={{ paddingTop: 'var(--epods--space-inset-m)', textAlign: 'right' }}>
									<Button
										allowed={allowed}
										displayMode={displayMode}
										denied={denied}
										theme="primary"
										onClick={(e: any) =>
											allowed === false ? null : props.onAction && props.onAction(e)
										}
									>
										{props.action}
									</Button>
								</footer>
							)}
						</PanelBW>
					</ul>
				</StyletronProvider>
			) : (
				<ul style={{ position: 'relative', margin: '0', padding: '0' }}>
					<PanelBW
						expanded={props.expanded}
						overrides={{
							PanelContainer: {
								style: props.cover
									? decoupledPanelPanelContainerCoverStyles
									: decoupledPanelPanelContainerStyles,
							},
							Header: { style: { display: 'none' } },
							ToggleIcon: toggleIconOverrides,
							Content: decoupledPanelContentStyles(props),
						}}
					>
						{subChildren}

						{props.action && props.onAction && (
							<footer style={{ paddingTop: 'var(--epods--space-inset-m)', textAlign: 'right' }}>
								<Button
									allowed={allowed}
									displayMode={displayMode}
									denied={denied}
									theme="primary"
									onClick={(e: any) =>
										allowed === false ? null : props.onAction && props.onAction(e)
									}
								>
									{props.action}
								</Button>
							</footer>
						)}
					</PanelBW>
				</ul>
			)}
		</>
	);
};

type EpoAType = IAccordion & withPermissionsProps;

export const EpoAccordion = (props: EpoAType) => {
	const childs: any[] = [];
	const subChildren = props.engine ? props.children.props.children : props.children;
	const { allowed, displayMode, denied, ...rest } = props;
	const toggleIconOverrides = {
		component: () => {
			return (
				<div style={{ position: 'absolute', left: '12px' }}>
					<Icon icon={props.expanded ? 'keyboard_arrow_right' : 'keyboard_arrow_down'} for="button" />
				</div>
			);
		},
	};
	subChildren.forEach((element: any, index: any) => {
		if (element.type === 'div') {
			const key = 'eacc-' + Date.now() + '-' + index;

			let item;
			if (props.multiple) {
				item = (
					<StatefulPanel
						key={key}
						title={element.props.title}
						overrides={{
							PanelContainer: { style: { marginLeft: '0' } },
							Header: {
								style: {
									justifyContent: 'start',
									paddingLeft: '40px',
									position: 'relative',
									fontSize: 'var(--epods--font-size-h4)',
								},
							},
							ToggleIcon: toggleIconOverrides,
							Content: {
								style: {
									fontFamily: 'var(--epods--font-secondary)',
									fontSize: 'var(--epods--font-size-p)',
								},
							},
						}}
					>
						{element}
					</StatefulPanel>
				);
			} else {
				item = (
					<PanelBW
						key={key}
						title={element.props.title}
						overrides={{
							PanelContainer: { style: { marginLeft: '0' } },
							Header: {
								style: {
									justifyContent: 'start',
									paddingLeft: '40px',
									position: 'relative',
									fontSize: 'var(--epods--font-size-h4)',
								},
							},
							ToggleIcon: toggleIconOverrides,
							Content: {
								style: {
									fontFamily: 'var(--epods--font-secondary)',
									fontSize: 'var(--epods--font-size-p)',
								},
							},
						}}
					>
						{element}
					</PanelBW>
				);
			}
			childs.push(item);
		}
	});

	const AccordionComponent = () => {
		return (
			<ThemeProvider theme={Theme}>
				{props.multiple && <ul style={{ margin: '0', padding: '0' }}>{childs}</ul>}
				{!props.multiple && <AccordionBW>{childs}</AccordionBW>}
			</ThemeProvider>
		);
	};

	return (
		<>
			{props.engine ? (
				props.displayMode === 1 && allowed === false ? null : (
					<StyletronProvider value={props.engine}>
						<AccordionComponent />
					</StyletronProvider>
				)
			) : props.displayMode === 1 && allowed === false ? null : (
				<AccordionComponent />
			)}
		</>
	);
};

export const Panel = EpoPanel;
export const DecoupledPanel = EpoDecoupledPanel;
export const Accordion = EpoAccordion;
