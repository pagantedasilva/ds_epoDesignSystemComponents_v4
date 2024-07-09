import React from 'react';
import ResponsiveLayout from "./ResponsiveLayout/index";

export default {
	title: 'CssTemplate/ResponsiveTemplate',
	component: ResponsiveLayout,
};

const Template = args => <ResponsiveLayout {...args} />;

export const ResponsiveTemplate = Template.bind({});
ResponsiveTemplate.args = { showSidebar: true };
