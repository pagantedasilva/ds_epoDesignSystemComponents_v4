import React, { useState } from 'react'
import { useStyletron } from '../../../Themes'
import { Button } from '../../Button'
import { MIcon } from '../../Icon'
import MemoSpinner, { DocSpinner as Spinner, IPropTypes } from './SpinnerDoc'

export default {
    title: 'Information/Spinner',
    component: Spinner,
    argTypes: {
    },
    parameters: {
        docs: {
            source: {
                type: 'code' // It shows all code of story not only the button definition
            },
            description: {
                component: ''
            }
        }
    }
}

export const Info = (args: IPropTypes) => {
    return (<Spinner {...args} />)
}



