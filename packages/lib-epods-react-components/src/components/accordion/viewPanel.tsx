import React from 'react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Icon } from '../icon/index';
import { Button } from '../button';
import { StatefulPanel } from 'baseui/accordion';
import { IPanel } from './typesPanel';
import { withPermissionsProps } from '../../hoc';
import { panelContentStyles, panelPanelConatinerStyles } from './styles';

type EpoType = IPanel & withPermissionsProps;

export const EpoPanel = (props: EpoType) => {
	// This is because of convertion to web components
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

	const [status, setStatus] = React.useState(props.expanded);

	const handleClick = () => {
		setStatus(!status);
	};

	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	const { allowed, displayMode, denied, ...rest } = props;

	return (
		<>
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
		</>
	);
};

export const Panel = EpoPanel;
