import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { ButtonGroup } from '../../..';
import { EpoButton as Button } from '../../..';
import { Provider as StyletronProvider } from 'styletron-react';
//import { host } from 'storybook-host';
import { Client as Styletron } from 'styletron-engine-atomic';
import { engine } from './0-button-info.stories';

export default {
	title: 'ButtonGroup',
	component: ButtonGroup,
};

storiesOf('ButtonGroup', module)
	.addParameters({
		info: { disable: false, propTables: [ButtonGroup], inline: false },
	})
	.add('ButtonGroup Toolbar', () => (
		<StyletronProvider value={engine}>
			<div style={{ padding: '8px', marginTop: '8px' }}>
				<div
					id="toolbar"
					style={{
						border: '1px solid var(--epods--border-color)',
						display: 'inline-block',
						height:
							'calc(var(--epods--line-height-base-p) + var(--epods--space-inset-s) + var(--epods--space-inset-s))',
						borderRadius: '4px',
						overflow: 'hidden',
						background: 'var(--epods--border-color)',
					}}
				>
					<ButtonGroup mode="checkbox" toolbar>
						<Button>One</Button>
						<Button>Two</Button>
						<Button>Three</Button>
					</ButtonGroup>
					<ButtonGroup mode="checkbox" toolbar segmented>
						<Button iconBefore="edit"></Button>
						<Button iconBefore="search"></Button>
						<Button iconBefore="chat"></Button>
					</ButtonGroup>
					<ButtonGroup mode="checkbox" toolbar>
						<Button>One</Button>
						<Button>Two</Button>
						<Button>Three</Button>
					</ButtonGroup>
				</div>
			</div>
		</StyletronProvider>
	));

/**
	 
					<ButtonGroup mode="checkbox">
						<Button iconBefore="edit"></Button>
						<Button iconBefore="search"></Button>
						<Button iconBefore="chat"></Button>
					</ButtonGroup>


					<Toolbar>
						<ButtonGroup mode="checkbox" toolbar>
							<Button iconBefore="edit"></Button>
							<Button iconBefore="search"></Button>
							<Button iconBefore="chat"></Button>
						</ButtonGroup>
						<ButtonGroup mode="checkbox" toolbar segmented>
							<Button iconBefore="edit"></Button>
							<Button iconBefore="search"></Button>
							<Button iconBefore="chat"></Button>
						</ButtonGroup>
					</Toolbar>


	 */
