import { StatefulPanel as BaseStatefulPanel } from '@epo/epods-react-components/src/Components/Panel';
import React from 'react';
import { PanelProps, StatefulPanelProps } from './types';

export const StatefulPanel = (props: PanelProps & StatefulPanelProps) => {
	return <BaseStatefulPanel {...props} hideShadow />;
};
