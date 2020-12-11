import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Checkbox } from '..';
import { DocCheckbox } from '../doc';
import { engine } from './1-checkbox-base.stories';
// import  '../../../build/Css-framework-base/'

export default {
	title: 'Checkbox',
};

storiesOf('Form/Checkbox', module).add('Checkbox status', () => (
	<StyletronProvider value={engine}>
		<Checkbox disabled>disabled</Checkbox>
		<Checkbox disabled checked  description="asfasfasdfsda">
			disabled checked
		</Checkbox>
		<Checkbox disabled isIndeterminate>
			disabled isIndeterminate
		</Checkbox>
		<br />
		<Checkbox error>error</Checkbox>
		<Checkbox error checked  description="asfasfasdfsda">
			error checked
		</Checkbox>
		<Checkbox error isIndeterminate>
			error isIndeterminate
		</Checkbox>
		<br />
		<Checkbox positive>positive</Checkbox>
		<Checkbox positive checked  description="asfasfasdfsda">
			positive checked
		</Checkbox>
		<Checkbox positive isIndeterminate>
			positive isIndeterminate
		</Checkbox>
	</StyletronProvider>
));
