import React from 'react';

import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { EIcon, MIcon } from '..';
import { IIcon } from '../types';
import { StatefulTooltip } from 'baseui/tooltip';

export default {
	title: 'Information/MIcon',
	component: MIcon,
	parameters: {
		docs: {
			source: {
				// type: 'code' // It shows all code of story not only the badge definition
			},
			description: {
				component: '',
			},
		},
	},
};
export const DecorativeIcon = ({ ...args }: IIcon) => {
	return <MIcon {...args} aria-hidden="true" icon="warning"></MIcon>;
};

export const AlternativeText = ({ ...args }: IIcon) => {
	return <MIcon {...args} aria-label="Global menu" title="Global menu" icon="apps" />;
};

export const EpoText = ({ ...args }: IIcon) => {
	return <EIcon {...args} aria-label="Global menu" title="Global menu" icon="search" />;
};

//const TooltipIcon = withTooltip(MIcon);

export const Tooltip = ({ ...args }: IIcon) => {
	return (
		<StatefulTooltip content={<span>Hello :)</span>}>
			<span>
				<MIcon role="button" tabindex={0} {...args} icon="warning"></MIcon>
			</span>
		</StatefulTooltip>
	);
};
