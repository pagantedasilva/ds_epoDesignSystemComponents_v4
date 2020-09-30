import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';
import App from '../simple-master-template/App';
export const engine = new Styletron({ prefix: 'epo-template-005-' });

export default {
	title: 'Templates',
};

// const renderIcons = icons.map((item, key) => <EpoIcon key={Date.now() + '-' + key} icon={item}></EpoIcon>);

storiesOf('Templates|Templates', module).add('Simple master detail', () => (
	<StyletronProvider value={engine}>
		<App />
	</StyletronProvider>
));
