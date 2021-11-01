import { StatefulPanelProps } from 'baseui/accordion';
import React from 'react';
import { ISmartProps } from './types';
import { StatefulViewPanel, ViewPanel } from './viewPanel';

import { Client as Styletron } from 'styletron-engine-atomic';
import { Provider as StyletronProvider } from 'styletron-react';
import { Theme, BaseProvider } from '../../Themes';

export { PanelFooter } from './viewPanel';

export type PanelProps = ISmartProps;

export const StatefulPanel = (props: ISmartProps & StatefulPanelProps) => {
	return <StatefulViewPanel {...props} />;
};

export const Panel = React.forwardRef((props: ISmartProps, ref: any) => {
	return <ViewPanel ref={ref} {...props} />;
});

export const TestPanel = (props: any) => {
	const engine = new Styletron({ prefix: 'root-' });

	return (
		<StyletronProvider value={engine}>
			<BaseProvider theme={Theme}>
				<Panel {...props} />
			</BaseProvider>
		</StyletronProvider>
	);
};
