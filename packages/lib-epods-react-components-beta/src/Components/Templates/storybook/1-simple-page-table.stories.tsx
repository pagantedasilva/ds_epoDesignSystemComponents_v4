import React from 'react';
import { storiesOf } from '@storybook/react';
import App from '../simple-page-table/App';

export default {
	title: 'Templates',
};

// const renderIcons = icons.map((item, key) => <EpoIcon key={Date.now() + '-' + key} icon={item}></EpoIcon>);

storiesOf('Templates/Page', module).add('Simple page table', () => (
	<>
		<App />
	</>
));
