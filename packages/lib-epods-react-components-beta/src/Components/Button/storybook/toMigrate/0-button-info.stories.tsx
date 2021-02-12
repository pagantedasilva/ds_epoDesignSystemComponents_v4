import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Button } from '../../';
import DocButton from '../../doc';

export default {
	title: 'Button',
	component: Button,
};

storiesOf('Basics/Button', module)
	.addParameters({
		info: {
			disable: false,
			propTables: [DocButton],
			inline: true,
			source: false,
			text: `
		export const Demo = () => {
			return (
				<Button>Primary</Button>
			);
		};`,
		},
	})
	.add('Button', () => <Button>Primary</Button>);
