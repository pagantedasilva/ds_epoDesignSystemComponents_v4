import React, { useState } from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { StatefulPopover } from '../..';
import { Input } from '../../../Input';
import { Button } from '../../../Button';
import { engine } from '../../../../../.storybook/StyletronEngine';

export default {
	title: 'Popover',
	component: StatefulPopover,
};

const PopoverDemo = () => {
	return (
		<StatefulPopover
			content={({ close }) => (
				<div style={{ padding: '8px' }}>
					<p>Hello, there!</p>
					<Input placeholder="Focusable Element" /> <br />
					<Button onClick={close}>Dismiss</Button>
				</div>
			)}
			returnFocus
			// eslint-disable-next-line jsx-a11y/no-autofocus
			autoFocus
		>
			<Button>Click me</Button>
		</StatefulPopover>
	);
};

storiesOf('Experimental/Popover', module)
	.addParameters({
		info: { disable: false, propTables: [StatefulPopover], inline: false },
	})
	.add('Popover basic stateful', () => (
		<StyletronProvider value={engine}>
			<PopoverDemo></PopoverDemo>
		</StyletronProvider>
	));
