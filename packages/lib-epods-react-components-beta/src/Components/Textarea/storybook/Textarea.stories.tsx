import React from 'react'
import { Provider as StyletronProvider } from 'styletron-react';
import { DocTextarea as Textarea, IPropTypes } from './TextareaDoc'
import '@epo/css-framework-alpha/lib/index.min.css'
import { engine } from '../../../../.storybook/StyletronEngine';


export default {
    title: 'Components/Form/Textarea',
    component: Textarea,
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

export const Info = (args: IPropTypes<any>) => (
    <StyletronProvider value={engine}>
        <Textarea {...args} ></Textarea>
    </StyletronProvider>
)