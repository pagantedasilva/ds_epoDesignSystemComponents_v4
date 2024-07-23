import {
	Panel as BasePanel,
	StatefulPanel as BaseStatefulPanel,
} from '@epo/epods-react-components/src/Components/Panel';
import React from 'react';
import { PanelProps, StatefulPanelProps } from './types';

export const StatefulPanel = (props: PanelProps & StatefulPanelProps) => {
	return <BaseStatefulPanel {...props} hideShadow />;
};

export const Panel = React.forwardRef((props: PanelProps, ref: any) => {
	return <BasePanel ref={ref} {...props} hideShadow />;
});
