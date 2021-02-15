import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { ButtonGroup } from '../..';
import { Button } from '../../../Button';
import { StatefulTooltip } from 'baseui/tooltip';

export default {
	title: 'toMigrate/ButtonGroup',
	component: ButtonGroup,
};

storiesOf('ToMigrate/Basics/ButtonGroup', module).add('Base', () => (
	<ButtonGroup ariaLabel="buttongroup" mode={'radio'} selected={[4]} spacing="mr-xs">
		<Button>Primary</Button>
		<Button iconBefore="edit">Primary</Button>
		<Button iconAfter="edit">Primary</Button>
		<Button aria-hidden="true" iconBefore="edit"></Button>
		<Button>Primary</Button>
		<Button>Primary</Button>
		<Button disabled>Primary</Button>
		<StatefulTooltip content="Tooltip" showArrow>
			<span>
				<Button shape="square">Primary</Button>
			</span>
		</StatefulTooltip>
	</ButtonGroup>
));
