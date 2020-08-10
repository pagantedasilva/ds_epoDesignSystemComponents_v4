import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { ButtonGroup } from '../../..';
import { EpoButton as Button } from '../../..';
import { Provider as StyletronProvider } from 'styletron-react';
//import { host } from 'storybook-host';
import { Client as Styletron } from 'styletron-engine-atomic';
import { Demo, Demo2 } from './story-components';
export const engine = new Styletron({ prefix: 'epo-button-group-' });

export default {
	title: 'ButtonGroup',
	component: ButtonGroup,
};

storiesOf('ButtonGroup', module)
	.addParameters({
		info: { disable: false, propTables: [ButtonGroup], inline: false },
	})
	.add('ButtonGroup Base', () => (
		<StyletronProvider value={engine}>
			<div style={{ padding: '8px', marginTop: '8px' }}>
				<h3>Primary</h3>
				<ButtonGroup mode={'checkbox'}>
					<Button>Onea</Button>
					<Button>Two</Button>
					<Button>Three</Button>
				</ButtonGroup>{' '}
				<ButtonGroup mode={'checkbox'}>
					<Button iconBefore="edit"></Button>
					<Button iconBefore="search"></Button>
					<Button iconBefore="chat"></Button>
				</ButtonGroup>
			</div>
			<div style={{ padding: '8px', marginTop: '8px' }}>
				<h3>Secondary</h3>
				<ButtonGroup mode={'checkbox'}>
					<Button theme="secondary">Onea</Button>
					<Button theme="secondary">Two</Button>
					<Button theme="secondary">Three</Button>
				</ButtonGroup>{' '}
				<ButtonGroup mode={'checkbox'}>
					<Button theme="secondary" iconBefore="edit"></Button>
					<Button theme="secondary" iconBefore="search"></Button>
					<Button theme="secondary" iconBefore="chat"></Button>
				</ButtonGroup>
			</div>
			<div style={{ marginTop: '8px' }}>
				<h3>Tertiary</h3>
				<div style={{ display: 'inline-block', padding: '8px', backgroundColor: '#f2f2f2' }}>
					<ButtonGroup mode={'checkbox'}>
						<Button theme="tertiary">Onea</Button>
						<Button theme="tertiary">Two</Button>
						<Button theme="tertiary">Three</Button>
					</ButtonGroup>{' '}
					<ButtonGroup mode={'checkbox'}>
						<Button theme="tertiary" iconBefore="edit"></Button>
						<Button theme="tertiary" iconBefore="search"></Button>
						<Button theme="tertiary" iconBefore="chat"></Button>
					</ButtonGroup>
				</div>
				<div style={{ display: 'inline-block', padding: '8px' }}>
					<ButtonGroup mode={'checkbox'}>
						<Button theme="tertiary">Onea</Button>
						<Button theme="tertiary">Two</Button>
						<Button theme="tertiary">Three</Button>
					</ButtonGroup>{' '}
					<ButtonGroup mode={'checkbox'}>
						<Button theme="tertiary" iconBefore="edit"></Button>
						<Button theme="tertiary" iconBefore="search"></Button>
						<Button theme="tertiary" iconBefore="chat"></Button>
					</ButtonGroup>
				</div>
			</div>
			<div style={{ marginTop: '8px' }}>
				<h3>Minimal</h3>
				<div style={{ display: 'inline-block', padding: '8px', backgroundColor: '#f2f2f2' }}>
					<ButtonGroup mode={'checkbox'}>
						<Button theme="minimal">Onea</Button>
						<Button theme="minimal">Two</Button>
						<Button theme="minimal">Three</Button>
					</ButtonGroup>{' '}
					<ButtonGroup mode={'checkbox'}>
						<Button theme="minimal" iconBefore="edit"></Button>
						<Button theme="minimal" iconBefore="search"></Button>
						<Button theme="minimal" iconBefore="chat"></Button>
					</ButtonGroup>
				</div>
				<div style={{ display: 'inline-block', padding: '8px' }}>
					<ButtonGroup mode={'checkbox'}>
						<Button theme="minimal">Onea</Button>
						<Button theme="minimal">Two</Button>
						<Button theme="minimal">Three</Button>
					</ButtonGroup>{' '}
					<ButtonGroup mode={'checkbox'}>
						<Button theme="minimal" iconBefore="edit"></Button>
						<Button theme="minimal" iconBefore="search"></Button>
						<Button theme="minimal" iconBefore="chat"></Button>
					</ButtonGroup>
				</div>
			</div>
			<div style={{ marginTop: '8px' }}>
				<h3>Blue-brand</h3>
				<div style={{ display: 'inline-block', padding: '8px', backgroundColor: '#f2f2f2' }}>
					<ButtonGroup mode={'checkbox'}>
						<Button theme="bluebrand">Onea</Button>
						<Button theme="bluebrand">Two</Button>
						<Button theme="bluebrand">Three</Button>
					</ButtonGroup>{' '}
					<ButtonGroup mode={'checkbox'}>
						<Button theme="bluebrand" iconBefore="edit"></Button>
						<Button theme="bluebrand" iconBefore="search"></Button>
						<Button theme="bluebrand" iconBefore="chat"></Button>
					</ButtonGroup>
				</div>
			</div>
		</StyletronProvider>
	));
