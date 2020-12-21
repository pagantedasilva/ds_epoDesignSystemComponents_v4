import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Input } from '..';
import { FormControl } from '../../Form-control';
import { DocInput } from '../doc';
import { Client as Styletron } from 'styletron-engine-atomic';
const engine = new Styletron({ prefix: 'epo-input-icon-' });

export default {
	title: 'Input',
};

storiesOf('Form/Input', module)
	.add('Input icon', () => (
		<StyletronProvider value={engine}>
			<div style={{ marginLeft: '40px', marginBottom: '30px', display: 'flex' }}>
				<div style={{ width: '200px' }}>
					<FormControl
						label={'label'}
						caption={() => 'caption'}
					>
						<Input placeholder="Placeholder" aria-label="Real label" iconBefore="search" />
					</FormControl>
				</div>
				<div style={{ width: '200px' }}>
					<FormControl
						label={'label'}
						caption={() => 'caption'}
					>
						<Input placeholder="Placeholder" aria-label="Real label" disabled iconBefore="search" />
					</FormControl>
				</div>
				<div style={{ width: '200px' }}>
					<FormControl
						label={'label'}
						caption={() => 'caption'}
					>
						<Input placeholder="Placeholder" aria-label="Real label" readonly iconBefore="search" />
					</FormControl>
				</div>
				<div style={{ width: '200px' }}>
					<FormControl
						label={'label'}
						caption={() => 'caption'}
					>
						<Input
							placeholder="Placeholder"
							aria-label="Real label"
							errorMessage="Error Message"
							error
							iconBefore="search"
						/>
					</FormControl>
				</div>
				<div style={{ width: '200px' }}>
					<FormControl
						label={'label'}
						caption={() => 'caption'}
					>
						<Input
							placeholder="Placeholder"
							aria-label="Real label"
							positiveMessage="Error Message"
							positive
							iconBefore="search"
						/>
					</FormControl>
				</div>
			</div>
		</StyletronProvider >
	));
