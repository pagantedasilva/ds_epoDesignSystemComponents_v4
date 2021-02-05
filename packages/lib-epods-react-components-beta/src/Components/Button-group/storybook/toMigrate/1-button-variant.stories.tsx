/* eslint-disable jsx-a11y/label-has-associated-control */
import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { ButtonGroup } from '../../';
import { Button } from '../../../Button';

export default {
	title: 'ButtonGroup',
	component: ButtonGroup,
};

storiesOf('Basics/ButtonGroup', module).add('ButtonGroup Variant', () => (
	<div style={{ padding: '8px', marginTop: '8px' }}>
		<div style={{ marginTop: '20px' }}>
			<h3>Checkbox variant</h3>
			<div style={{ display: 'flex' }}>
				<ButtonGroup spacing="mr-xs" mode={'checkbox'} selected={[1]}>
					<Button>Primary</Button>
					<Button iconBefore="edit">Primary</Button>
					<Button iconAfter="edit">Primary</Button>
					<Button iconBefore="edit"></Button>
					<Button>Primary</Button>
				</ButtonGroup>
			</div>
		</div>
		<div style={{ marginTop: '20px' }}>
			<h3>Radio variant</h3>
			<div style={{ display: 'flex' }}>
				<ButtonGroup spacing="mr-xs" mode="radio">
					<Button>Primary</Button>
					<Button iconBefore="edit">Primary</Button>
					<Button iconAfter="edit">Primary</Button>
					<Button iconBefore="edit"></Button>
					<Button>Primary</Button>
				</ButtonGroup>
			</div>
		</div>
		<div style={{ marginTop: '20px' }}>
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
));
