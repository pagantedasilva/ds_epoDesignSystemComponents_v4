import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { ButtonGroup } from '../..';
import { Button } from '../../../Button';

export default {
	title: 'toMigrate/ButtonGroup',
	component: ButtonGroup,
};

storiesOf('ToMigrate/Basics/ButtonGroup', module).add('ButtonGroup Size', () => (
	<>
		<ButtonGroup mode={'radio'} selected={[4]} size="mini">
			<Button>Primary</Button>
			<Button iconBefore="edit">Primary</Button>
			<Button iconAfter="edit">Primary</Button>
			<Button aria-hidden="true" iconBefore="edit"></Button>
			<Button>Primary</Button>
			<Button>Primary</Button>
			<Button disabled>Primary</Button>
			<Button>Primary</Button>
		</ButtonGroup>

		<ButtonGroup mode={'radio'} selected={[4]} size="compact" spacing="mt-m">
			<Button>Primary</Button>
			<Button iconBefore="edit">Primary</Button>
			<Button iconAfter="edit">Primary</Button>
			<Button aria-hidden="true" iconBefore="edit"></Button>
			<Button>Primary</Button>
			<Button>Primary</Button>
			<Button disabled>Primary</Button>
			<Button>Primary</Button>
		</ButtonGroup>

		<ButtonGroup ariaLabel="edit" mode={'radio'} selected={[4]} size="large" spacing="mt-m">
			<Button>Primary</Button>
			<Button iconBefore="edit">Primary</Button>
			<Button iconAfter="edit">Primary</Button>
			<Button aria-hidden="true" iconBefore="edit"></Button>
			<Button>Primary</Button>
			<Button>Primary</Button>
			<Button disabled>Primary</Button>
			<Button>Primary</Button>
		</ButtonGroup>
	</>
));
