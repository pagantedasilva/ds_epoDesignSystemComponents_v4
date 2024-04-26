import React from 'react';
import { TButton } from '../../../../../lib-epods-react-components/src/Components/Button';
import { Button } from '..';

export default {
	title: 'Basics/Button/Variants/Tooltip',
	component: Button,
	args: {
		story: "dev" // STORYBOOK :: SEARCH AND REPLACE
	},
};

export const Tooltip = () => (
	<div className="p-m">
		<TButton tooltip={{
			content: 'Manager page',
			placement: 'bottomLeft',
		}}>Button</TButton>
	</div>
);
