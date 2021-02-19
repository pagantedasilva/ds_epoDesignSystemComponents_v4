import React from 'react'
import { DocDatepicker as Datepicker, IPropTypes } from './DatepickerDoc'

export default {
    title: 'Form/Datepicker',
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
                component: '' 
            } 
        }
    }
}

export const Info = (args: IPropTypes) => (
        <Datepicker {...args}  >Datepicker label</Datepicker>
)