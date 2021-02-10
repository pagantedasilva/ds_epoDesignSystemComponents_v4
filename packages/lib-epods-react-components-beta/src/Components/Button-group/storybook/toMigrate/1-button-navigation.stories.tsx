/* eslint-disable jsx-a11y/label-has-associated-control */
import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { ButtonGroup } from '../../';
import { Button } from '../../../Button';

export default {
	title: 'ButtonGroup',
	component: ButtonGroup,
};

storiesOf('Basics/ButtonGroup', module).add('ButtonGroup Navigation', () => (
		<div style={{ padding: '8px', marginTop: '8px' }}>
			<div>
				<h3>Navigation variant</h3>
				<ButtonGroup spacing="mr-xs" mode="radio" navigationStyle>
					<Button iconBefore="edit"></Button>
					<Button iconBefore="search"></Button>
					<Button iconBefore="chat"></Button>
				</ButtonGroup>
			</div>
		</div>
));
