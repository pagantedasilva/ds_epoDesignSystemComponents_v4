import React from 'react'
import { Provider as StyletronProvider } from 'styletron-react';
import { DocRadioGroup as RadioGroup, IPropTypes } from './RadioDoc'
import '@epo/css-framework-alpha/lib/index.min.css'
import { engine } from '../../../../.storybook/StyletronEngine';


export default {
    title: 'Components/Form/RadioGroup',
    component: RadioGroup,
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
                component: 'Radios are used when only one choice may be selected in a series of options.' 
            } 
        }
    }
}

export const Info = (args: IPropTypes) => (
    <StyletronProvider value={engine}>
        <RadioGroup {...args} ></RadioGroup>
    </StyletronProvider>
)