import React from 'react';
import { Button } from '../Button';
import { Panel } from 'baseui/accordion';
import { IDummyProps } from './types';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';
import { panelContentStyles, panelPanelConatinerStyles, panelContentInsetStyles, panelHeaderStyles } from './styles';
import { panelToggleIconOverrides } from './overrides';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';


type EpoType = IDummyProps & withPermissionsProps;

export const ViewPanel = (props: EpoType) => {

	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	const { allowed = true, displayMode = 0, denied = null, ...rest } = props;
	const HTMLAttrs = getHTMLAttributes(props)

	return (
		<div
			id={props.id}
			key={props.key}
			{...HTMLAttrs.dataProps}
			{...HTMLAttrs.ariaProps}
			className={props.className && props.className + ' ' + props.spacing && props.spacing}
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
					{props.children}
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
