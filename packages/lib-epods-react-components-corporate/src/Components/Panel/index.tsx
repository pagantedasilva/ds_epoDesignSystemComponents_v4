import { MIcon } from '@epo/epods-react-components/src/Components/Icon';
import {
	Panel as BasePanel,
	StatefulPanel as BaseStatefulPanel,
} from '@epo/epods-react-components/src/Components/Panel';
import { useStyletron } from '@epo/epods-react-components/src/Themes';
import React, { useState } from 'react';
import { PanelProps, StatefulPanelProps } from './types';

export const StatefulPanel = (props: PanelProps & StatefulPanelProps) => {
	const [useCss] = useStyletron();
	const [expanded, setExpanded] = useState(props.expanded);

	return (
		<BaseStatefulPanel
			{...props}
			onChange={(args: { expanded: boolean }) => setExpanded(expanded)}
			headerBackground="var(--epods--panel-header-bg)"
			overrides={{
				ToggleIcon: {
					component: () => (
						<MIcon
							icon="devices_other"
							className={useCss({ marginRight: 'var(--epods--panel-header-padding-margin-icon)' })}
						/>
					),
				},
			}}
			title={
				<>
					<h4 className={'d-flex justify-content-between align-items-center w-100 m-0'}>
						<div className="mr-l">Accordion Title</div>
						<div className="mb-0">
							<MIcon icon={expanded ? 'remove' : 'add'} />
						</div>
					</h4>
				</>
			}
		/>
	);
};

export const Panel = React.forwardRef((props: PanelProps, ref: any) => {
	return <BasePanel ref={ref} {...props} />;
});
