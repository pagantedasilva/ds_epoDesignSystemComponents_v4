import React from 'react'
import { DocDatepicker as Datepicker, IPropTypes } from './DatepickerDoc'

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
        <Datepicker {...args}  >Datepicker label</Datepicker>
)