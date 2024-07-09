import React from 'react';
import { ResponsiveLayout, ResponsiveLayoutProps } from './ResponsiveLayout/index';

export default {
	title: 'CssTemplate/ResponsiveTemplate',
	component: ResponsiveLayout,
	argTypes: {
		headerTitle: {
			type: { name: 'string' },
			defaultValue: 'This is a title',
			description: 'Title displayed in the header of the layout.',
			control: { type: 'text' },
		},
		showSidebarProp: {
			type: { name: 'boolean' },
			defaultValue: true,
			description: 'Toggle to show or hide the sidebar.',
			control: { type: 'boolean' },
		},
		sideBarContent: {
			type: { name: 'object' },
			defaultValue: <p className="p-m">This is the sidebar</p>,
			description: 'Content to display in the sidebar.',
			control: { type: 'object' },
		},
		primaryContent: {
			type: { name: 'object' },
			defaultValue: <p className="p-m">This is the primary content</p>,
			description: 'Primary content to display in the main section.',
			control: { type: 'object' },
		},
		secondaryContent: {
			type: { name: 'object' },
			defaultValue: <p className="p-m">This is the secondary content</p>,
			description: 'Secondary content to display in the side section.',
			control: { type: 'object' },
		},
	},
};

const Template = (args: ResponsiveLayoutProps) => (
	<div>
		<ResponsiveLayout {...args} />
	</div>
);

export const ResponsiveTemplate = Template.bind({});
ResponsiveTemplate.args = {
	headerTitle: 'This is a title',
	showSidebarProp: true,
	sideBarContent: <p className="p-m">This is the sidebar</p>,
	primaryContent: <p className="p-m">This is the primary content</p>,
	secondaryContent: <p className="p-m">This is the secondary content</p>,
};
