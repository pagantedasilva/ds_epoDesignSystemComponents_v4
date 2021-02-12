import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { ButtonGroup } from '../..';
import { Button } from '../../../Button';

export default {
	title: 'ButtonGroup',
	component: ButtonGroup,
};

storiesOf('Basics/ButtonGroup', module).add('Variants', () => (
	<>
		<div>
			<ButtonGroup mode={'radio'} selected={[4]} kind="primary">
				<Button>Primary</Button>
				<Button iconBefore="edit">Primary</Button>
				<Button iconAfter="edit">Primary</Button>
				<Button iconBefore="edit"></Button>
				<Button>Primary</Button>
				<Button>Primary</Button>
				<Button disabled>Primary</Button>
				<Button>Primary</Button>
			</ButtonGroup>
		</div>
		<div>
			<ButtonGroup mode={'radio'} selected={[4]} kind="secondary" spacing="mt-m">
				<Button>Primary</Button>
				<Button iconBefore="edit">Primary</Button>
				<Button iconAfter="edit">Primary</Button>
				<Button iconBefore="edit"></Button>
				<Button>Primary</Button>
				<Button>Primary</Button>
				<Button disabled>Primary</Button>
				<Button>Primary</Button>
			</ButtonGroup>
		</div>
		<div>
			<ButtonGroup mode={'radio'} selected={[4]} kind="tertiary" spacing="mt-m">
				<Button>Primary</Button>
				<Button iconBefore="edit">Primary</Button>
				<Button iconAfter="edit">Primary</Button>
				<Button iconBefore="edit"></Button>
				<Button>Primary</Button>
				<Button>Primary</Button>
				<Button disabled>Primary</Button>
				<Button>Primary</Button>
			</ButtonGroup>
		</div>
	</>
));
