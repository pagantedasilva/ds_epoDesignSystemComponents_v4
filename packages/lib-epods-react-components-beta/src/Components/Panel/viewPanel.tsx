import React from 'react';
import { Button } from '../Button';
import { Panel } from 'baseui/accordion';
import { IDummyProps } from './types';
import { panelContentStyles, panelPanelConatinerStyles, panelContentInsetStyles, panelHeaderStyles } from './styles';
import { panelToggleIconOverrides } from './overrides';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { useStyletron } from '../../Themes';

export const ViewPanel = (props: IDummyProps) => {
	const HTMLAttrs = getHTMLAttributes(props);
	const [css] = useStyletron();

	const PanelElement = (props: IDummyProps, $theme: any) => {
		return (
			<Panel
				{...props}
				overrides={{
					// PanelContainer: panelPanelConatinerStyles(props, HTMLAttrs) as any,
					Header: panelHeaderStyles as object,
					ToggleIcon: panelToggleIconOverrides(props.status), //TODO: check isOpen options and move to overrides.tsx
					Content: panelContentStyles(), //TODO: check isOpen options and move to overrides.tsx
				}}
			>
				<div>
					{props.children}
					{props.action && props.onAction && (
						<footer style={{ paddingTop: 'var(--epods--space-inset-m)', textAlign: 'right' }}>
							<Button theme="primary" onClick={(e: any) => props.onAction && props.onAction(e)}>
								{props.action}
							</Button>
						</footer>
					)}
				</div>
			</Panel>
		);
	};

	if (props.withoutContainer) {
		return <PanelElement {...props} />;
	}
	return (
		<ul className={css({ paddingLeft: '0' })}>
			<PanelElement {...props} />
		</ul>
	);
};
