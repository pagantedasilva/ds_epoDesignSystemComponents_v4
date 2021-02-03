import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { ButtonGroup } from '../../';
import { Button } from '../../../Button';

export default {
	title: 'ButtonGroup',
	component: ButtonGroup,
};

storiesOf('Basics/ButtonGroup', module)
	.add('ButtonGroup', () => (
			<div style={{ padding: '8px', marginTop: '8px' }}>
				<div>
					<h3>Base 2</h3>
					<div style={{ display: 'flex' }}>
						<ButtonGroup kind="secondary" spacing="mr-xs">
							<Button>One</Button>
							<Button>Two</Button>
							<Button>Three</Button>
						</ButtonGroup>
						<ButtonGroup shape="pill" spacing="mr-xs">
							<Button iconBefore="edit"></Button>
							<Button iconBefore="search"></Button>
							<Button iconBefore="chat"></Button>
						</ButtonGroup>
					</div>
				</div>
				<div>
					<h3>Disabled</h3>
					<div style={{ display: 'flex' }}>
						<ButtonGroup size="large" spacing="mr-xs" disabled>
							<Button>One</Button>
							<Button>Two</Button>
							<Button>Three</Button>
						</ButtonGroup>
						<ButtonGroup size="compact" disabled>
							<Button iconBefore="edit"></Button>
							<Button iconBefore="search"></Button>
							<Button iconBefore="chat"></Button>
						</ButtonGroup>
					</div>
				</div>
			</div>
	));
