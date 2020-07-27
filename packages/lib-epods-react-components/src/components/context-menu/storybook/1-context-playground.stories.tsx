import React from 'react';
import { storiesOf } from '@storybook/react';
import { ContextMenu } from '../index';

export default {
	title: 'ContextMenu',
};

// const renderContextMenus = icons.map((item, key) => <EpoContextMenu key={Date.now() + '-' + key} icon={item}></EpoContextMenu>);

storiesOf('ContextMenu', module).add('ContextMenu playground', () => (
	<div>
		<ContextMenu></ContextMenu>
	</div>
));
