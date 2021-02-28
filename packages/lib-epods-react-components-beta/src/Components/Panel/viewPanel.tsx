import React from 'react';
import { Button } from '../Button';
import { Panel } from 'baseui/accordion';
import { IDummyProps } from './types';
import { contentStyles } from './styles';
import { styled, useStyletron } from '../../Themes';
import { PanelOverrides } from './overrides';
import { marginSize, paddingSize } from '../../Utilities/utils/Theming';

export const ViewPanel = (props: IDummyProps) => {
	const [css, theme] = useStyletron();

	const PanelElement = (props: IDummyProps, $theme: any) => {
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

	if (props.withoutContainer) {
		return <PanelElement {...props} />;
	}
	return (
		<PanelContainer>
			<PanelElement {...props} />
		</PanelContainer>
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

const PanelContainer = styled('ul', ({ $theme }: any) => {
	return {
		...paddingSize('0', '0', '0', '0'),
		...marginSize('0', '0', '0', '0'),
	};
});
