import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { ButtonGroup } from '../..';
import { Button } from '../../../Button';

export default {
	title: 'toMigrate/ButtonGroup',
	component: ButtonGroup,
};

storiesOf('ToMigrate/Basics/ButtonGroup', module).add('Disabled', () => (
	<ButtonGroup mode={'radio'} selected={[4]} spacing="mr-xs" disabled>
		<Button>Primary</Button>
		<Button iconBefore="edit">Primary</Button>
		<Button iconAfter="edit">Primary</Button>
		<Button aria-hidden="true" iconBefore="edit"></Button>
		<Button>Primary</Button>
		<Button>Primary</Button>
		<Button disabled>Primary</Button>
		<Button>Primary</Button>
	</ButtonGroup>
));
