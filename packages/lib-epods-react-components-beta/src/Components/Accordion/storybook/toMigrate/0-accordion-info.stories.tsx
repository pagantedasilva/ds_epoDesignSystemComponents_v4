import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Accordion } from '../../';
import { Provider as StyletronProvider } from 'styletron-react';
import { Demo } from './story-components';

export default {
	title: 'Accordion',
	component: Accordion,
};

storiesOf('Experimental/Accordion', module)
	.add('Accordion', () => (<Demo />));
