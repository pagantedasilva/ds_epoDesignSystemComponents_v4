import React, { useState } from 'react';
import { useStyletron } from '../../../Themes';
import { Button } from '../../Button';
import { MIcon } from '../../Icon';
import MemoSpinner, { DocSpinner as Spinner, IPropTypes } from './SpinnerDoc';

export default {
	title: 'Information/Spinner',
	component: Spinner,
	argTypes: {
		id: { table: { category: 'Generic attributes' } },
		className: { table: { category: 'Generic attributes' } },
		HtmlKey: { table: { category: 'Generic attributes' } },
		HtmlRef: { table: { category: 'Generic attributes' } },
		HtmlTitle: { table: { category: 'Generic attributes' } },
		'aria-attr': { table: { category: 'Generic attributes' } },
		'data-attr': { table: { category: 'Generic attributes' } },
	},
	parameters: {
		docs: {
			source: {
				type: 'code', // It shows all code of story not only the button definition
			},
			description: {
				component: '',
			},
		},
	},
};

export const Info = (args: IPropTypes) => {
	return <Spinner {...args} />;
};
