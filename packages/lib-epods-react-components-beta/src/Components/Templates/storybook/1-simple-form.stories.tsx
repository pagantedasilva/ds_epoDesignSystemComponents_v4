import React from 'react';
import { storiesOf } from '@storybook/react';
import App from '../simple-form-template/App';

export default {
	title: 'Templates',
};

// const renderIcons = icons.map((item, key) => <EpoIcon key={Date.now() + '-' + key} icon={item}></EpoIcon>);

storiesOf('Templates/Form', module).add('Simple form', () => (
	<>
		<App />
	</>
));
