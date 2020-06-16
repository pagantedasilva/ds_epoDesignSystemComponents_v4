import React from 'react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Icon } from '../icon/index';
import { Button } from '../button';
import { Panel as PanelBW } from 'baseui/accordion';
import { IDecoupledPanel } from './typesDecoupledPanel';
import { withPermissionsProps } from '../../hoc';
import {
	decoupledPanelPanelContainerCoverStyles,
	decoupledPanelPanelContainerStyles,
	decoupledPanelContentStyles,
} from './styles';

type EpoDType = IDecoupledPanel & withPermissionsProps;

export const EpoDecoupledPanel = (props: EpoDType & withPermissionsProps) => {
	// This is because of convertion to web components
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

	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	const { allowed, displayMode, denied, ...rest } = props;

	return (
		<>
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
								onClick={(e: any) => (allowed === false ? null : props.onAction && props.onAction(e))}
							>
								{props.action}
							</Button>
						</footer>
					)}
				</PanelBW>
			</ul>
		</>
	);
};

export const DecoupledPanel = EpoDecoupledPanel;
