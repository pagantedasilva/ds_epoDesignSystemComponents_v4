import React from 'react';
import { Icon } from '../Icon';
import { Button } from '../Button';
import { Panel } from 'baseui/accordion';
import { IDummyProps } from './types';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';
import { panelContentStyles, panelPanelConatinerStyles, panelContentInsetStyles, panelHeaderStyles } from './styles';
import { StyletronComponent, styled } from 'styletron-react';

type EpoType = IDummyProps & withPermissionsProps;

export const ViewPanel = (props: EpoType) => {
	// This is because of convertion to web components
	const webComponentsChildren = { ...props } as any;
	const subChildren = props.engine ? webComponentsChildren.children.props.children : props.children;

	const panelToggleIconOverrides = (status: any) => {
		const StyledIconOverrides: StyletronComponent<any> = styled('div', {
			position: 'absolute',
			left: '8px',
		});
		return {
			component: () => {
				return (
					<StyledIconOverrides>
						<Icon icon={!status ? 'keyboard_arrow_right' : 'keyboard_arrow_down'} for="button" />
					</StyledIconOverrides>
				);
			},
		};
	};

	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	const { allowed = true, displayMode = 0, denied = null, ...rest } = props;
	const dataProps: any = { ...props };
	Object.keys(dataProps).map(function(key, _index) {
		if (!key.startsWith('data-')) {
			delete dataProps[key];
		}
	});
	const ariaProps: any = { ...props };
	Object.keys(ariaProps).map(function(key, _index) {
		if (!key.startsWith('aria-')) {
			delete ariaProps[key];
		}
	});

	return (
		<div
			{...dataProps}
			id={props.id}
			key={props.key}
			{...ariaProps}
			className={props.spacing}
		>
			<Panel
				{...rest}
				/* initialState={props.expanded ? { expanded: true } : { expanded: false }} */
				overrides={{
					PanelContainer: panelPanelConatinerStyles,
					Header: panelHeaderStyles as object,
					ToggleIcon: panelToggleIconOverrides(status), //TODO: check isOpen options and move to overrides.tsx
					Content: panelContentStyles(status), //TODO: check isOpen options and move to overrides.tsx
				}}
			>
				<div style={panelContentInsetStyles}>
					{subChildren}
					{props.action && props.onAction && (
						<footer style={{ paddingTop: 'var(--epods--space-inset-m)', textAlign: 'right' }}>
							<Button
								//allowed={allowed} //TODO: use withPermission HOC
								//denied={denied}
								//displayMode={displayMode}
								theme="primary"
								onClick={(e: any) => allowed && props.onAction && props.onAction(e)}
							>
								{props.action}
							</Button>
						</footer>
					)}
				</div>
			</Panel>
		</div>
	);
};
