import { Panel as BasePanel } from '@epo/epods-react-components/src/Components/Panel';
import React from 'react';
import { PanelAccordion } from './PanelAccordion';
import { PanelHeadlines } from './PanelHeadlines';
import { ShowMorePanel } from './ShowMorePanel';
import { StatefulPanel } from './StatefulPanel';
import { PanelProps } from './types';

export { PanelAccordion, PanelHeadlines, ShowMorePanel, StatefulPanel };
export { Accordion } from '@epo/epods-react-components/src/Components/Accordion';

export const Panel = React.forwardRef((props: PanelProps, ref: any) => {
	return <BasePanel ref={ref} {...props} hideShadow />;
});
