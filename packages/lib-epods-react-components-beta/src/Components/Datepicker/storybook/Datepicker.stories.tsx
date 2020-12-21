import React from 'react'
import { Provider as StyletronProvider } from 'styletron-react';
import { DocDatepicker as Datepicker, IPropTypes } from './DatepickerDoc'
import { engine } from '../../../../.storybook/StyletronEngine';

export default {
    title: 'Components/Form/Datepicker',
    component: Datepicker,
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
                component: 'A simple and reusable component to work with or select a date or a range of dates.' 
            } 
        }
    }
}

export const Info = (args: IPropTypes) => (
    <StyletronProvider value={engine}>
        <Datepicker {...args}  >Datepicker label</Datepicker>
    </StyletronProvider>
)