import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { StatefulTooltip } from '../../../Tooltip';
import { Button } from '../../../Button';
import { ButtonGroup } from '../../../Button-group';
import { Toolbar } from '../../../Toolbar';

export default {
	title: 'toMigrate/Toolbar',
	component: Toolbar,
};

storiesOf('Experimental/Toolbar', module).add('Toolbar Tooltip', () => (
	<>
		<Toolbar spacing="mr-xs">
			<ButtonGroup mode="radio">
				<StatefulTooltip content="Edit" position="bottom">
					<span>
						<Button iconBefore="edit"></Button>
					</span>
				</StatefulTooltip>
			</ButtonGroup>
		</Toolbar>
		<Toolbar>
			<ButtonGroup mode="radio">
				<StatefulTooltip content="HDR on" position="bottom">
					<span>
						<Button iconBefore="hdr_on"></Button>
					</span>
				</StatefulTooltip>
				<StatefulTooltip content="HDR off" position="auto">
					<span>
						<Button iconBefore="hdr_off"></Button>
					</span>
				</StatefulTooltip>
				<StatefulTooltip content="Edit" position="bottom">
					<span>
						<Button iconBefore="edit"></Button>
					</span>
				</StatefulTooltip>
			</ButtonGroup>
			<ButtonGroup mode="radio">
				<StatefulTooltip content="HDR on" position="bottom">
					<span>
						<Button iconBefore="hdr_on"></Button>
					</span>
				</StatefulTooltip>
				<StatefulTooltip content="HDR off" position="auto">
					<span>
						<Button iconBefore="hdr_off"></Button>
					</span>
				</StatefulTooltip>
				<StatefulTooltip content="Edit" position="bottom">
					<span>
						<Button iconBefore="edit"></Button>
					</span>
				</StatefulTooltip>
			</ButtonGroup>
		</Toolbar>
	</>
));
