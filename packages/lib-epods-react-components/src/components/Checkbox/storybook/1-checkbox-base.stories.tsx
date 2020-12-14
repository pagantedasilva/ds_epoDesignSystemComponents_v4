import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';
import { Checkbox } from '..';
import { DocCheckbox } from '../doc';
import { IPropTypes } from '../doc';
const engine = new Styletron({ prefix: 'epo-checkbox-' });


export default {
    title: 'Components/Form/Checkbox',
    component: Checkbox,
    // argTypes: { onClick: { action: 'clicked' } }
    /* argTypes: {
        theme:      { table: { category: 'Theming and layout' } },
        isSelected: { table: { category: 'Theming and layout' } },
        disabled:   { table: { category: 'Theming and layout' } },
        type:       { table: { category: 'Theming and layout' } },
        isLoading:  { table: { category: 'Theming and layout' } },
        spacing:    { table: { category: 'Theming and layout' } },
        text:       { table: { category: 'Content' } },
        iconBefore: { table: { category: 'Content' } },
        iconAfter:  { table: { category: 'Content' } },
        onClick:    { table: { category: 'Events' }, action: 'clicked' },
        onFocus:    { table: { category: 'Events' }, action: 'focused' },
        onBlur:     { table: { category: 'Events' }, action: 'blured' },
        ariaLabel:  { table: { category: 'Element attributes' } },
        'aria-*':   { table: { category: 'Element attributes' } },
        'data-*':   { table: { category: 'Element attributes' } },
        id:         { table: { category: 'Element attributes' } },
        name:       { table: { category: 'Element attributes' } },
        href:       { table: { category: 'Routing' } },
        target:     { table: { category: 'Routing' } },
    }, */
    parameters: {
        actions: {
            //argTypesRegex: '^on.*',
            //handles: ['mouseover', 'click .btn'],
        },
        docs: {
            source: {
              // type: 'code' // It shows all code of story not only the button definition
            },
            description: { 
                component: 'Buttons provide cues for actions and events. These fundamental components allow users to process actions or navigate an experience.' 
            } 
        }
    }
}

export const Info = (args: IPropTypes) => (
	<StyletronProvider value={engine}>
		<Checkbox>Checkbox</Checkbox>
		<Checkbox checked>Checkbox</Checkbox>
		<Checkbox isIndeterminate>Checkbox</Checkbox>
	</StyletronProvider>
);
