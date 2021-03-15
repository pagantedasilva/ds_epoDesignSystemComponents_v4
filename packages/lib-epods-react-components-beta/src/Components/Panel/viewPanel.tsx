import React from 'react';
import { Button } from '../Button';
import { Panel, Accordion } from 'baseui/accordion';
import { IDummyProps } from './types';
import { contentStyles } from './styles';
import { styled, useStyletron } from '../../Themes';
import { PanelOverrides } from './overrides';
import { marginSize, paddingSize } from '../../Utilities/utils/Theming';

export const ViewPanel = (props: IDummyProps) => {
	const [css, theme] = useStyletron();

	return ( 
		<Panel {...props} overrides={PanelOverrides(props)}>
			<div className={css(contentStyles(props, theme))}>
				{props.children}
				{props.actionLabel && props.onAction && (
					<PanelFooter>
						<div></div>
						<div>
							<Button theme="primary" onClick={(e: any) => props.onAction && props.onAction(e)}>
								{props.actionLabel}
							</Button>
						</div>
					</PanelFooter>
				)}
			</div>
		</Panel>
	);
};

export const PanelFooter = styled('div', ({ $theme }: any) => {
	return {
		display: 'flex',
		justifyContent: 'space-between',
		alignItems: 'center',
		marginTop: 'var(--epods--space-inset-m)',
		width: '100%',
	};
});