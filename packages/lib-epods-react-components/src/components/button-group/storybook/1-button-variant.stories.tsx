/* eslint-disable jsx-a11y/label-has-associated-control */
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

storiesOf('Basics/ButtonGroup', module).add('ButtonGroup Variant', () => (
	<StyletronProvider value={engine}>
		<div style={{ padding: '8px', marginTop: '8px' }}>
			<div>
				<h3>Checkbox variant</h3>
				<div style={{ display: 'flex' }}>
					<ButtonGroup spacing="mr-xs" mode={'checkbox'} selected={[1]}>
						<Button>One</Button>
						<Button>Two</Button>
						<Button>Three</Button>
					</ButtonGroup>
					<ButtonGroup spacing="mr-xs" mode={'checkbox'} selected={[1]}>
						<Button iconBefore="edit"></Button>
						<Button iconBefore="search"></Button>
						<Button iconBefore="chat"></Button>
					</ButtonGroup>
				</div>
			</div>
			<div>
				<h3>Radio variant</h3>
				<div style={{ display: 'flex' }}>
					<ButtonGroup spacing="mr-xs" mode="radio">
						<Button>One</Button>
						<Button>Two</Button>
						<Button>Three</Button>
					</ButtonGroup>
					<ButtonGroup mode="radio">
						<Button iconBefore="edit"></Button>
						<Button iconBefore="search"></Button>
						<Button iconBefore="chat"></Button>
					</ButtonGroup>
				</div>
			</div>
			<div>
				<h3>Navigation variant</h3>
				<div style={{ display: 'flex' }}>
					<ButtonGroup spacing="mr-xs" mode="radio" navigationStyle>
						<Button>One</Button>
						<Button>Two</Button>
						<Button>Three</Button>
					</ButtonGroup>
					<ButtonGroup mode="radio" navigationStyle>
						<Button iconBefore="edit"></Button>
						<Button iconBefore="search"></Button>
						<Button iconBefore="chat"></Button>
					</ButtonGroup>
				</div>
			</div>
		</div>
	</StyletronProvider>
));
