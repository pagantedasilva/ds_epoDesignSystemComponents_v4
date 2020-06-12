import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Link as EpoLink, Icon } from '../../../../src';
import { Route } from 'react-router-dom'
import { withKnobs, text, boolean, number, object } from '@storybook/addon-knobs';
import { engine } from '../../0-Welcome.stories';
import {
  BrowserRouter as Router
} from "react-router-dom";

export default {
	title: 'Link',
	decorators: [withKnobs],
};

storiesOf('Link', module)
	.addParameters({
		info: { disable: false, propTables: [EpoLink], inline: true },
	})
	.add('Link playground', () => (
		<StyletronProvider value={engine}>
			<div style={{ width: '400px', margin: '25px', marginTop: '25px' }}>
				<EpoLink
					url={text('URL', '#')}
					label={text('Label', 'Link text')}
					allowed={boolean('allowed', true)}
					displayMode={number('mode', 0)}
					denied={<Icon icon="warning" />}
				/>
			</div>
		</StyletronProvider>
	));
