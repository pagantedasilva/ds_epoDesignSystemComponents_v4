import React from 'react';
import { ResponsiveLayout, ResponsiveLayoutProps } from './ResponsiveLayout/index';

export default {
	title: 'CssTemplate/ResponsiveTemplate',
	component: ResponsiveLayout,
	argTypes: {
		appName: {
			control: { type: 'text' },
			defaultValue: true,
		},
		showSidebar: {
			control: { type: 'boolean' },
			defaultValue: true,
		},
		loggedUserId: {
			control: { type: 'number', min: 1, max: 7 },
			defaultValue: 1,
		},
	},
};

const Template = ({ appName, ...args }: ResponsiveLayoutProps) => {
	return (
		<div>
			<ResponsiveLayout appName={appName} showSidebarProp={args.showSidebarProp} />
		</div>
	);
};

export const ResponsiveTemplate = Template.bind({});
ResponsiveTemplate.args = { loggedUserId: '1', appName: 'This is a title', showSidebarProp: true };
