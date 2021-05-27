import { DocAvatar as Avatar } from './AvatarDoc';
import '@epo/css-framework/lib/index.min.css';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';

export default {
	title: 'Information/Avatar',
	component: Avatar,
	argTypes: {
		id: { table: { category: 'Root item properties' } },
		...getStorybookBaseTableConfig,
	},
	parameters: {
		docs: {
			source: {
			},
			description: {
				component: '',
			},
		},
	},
};
