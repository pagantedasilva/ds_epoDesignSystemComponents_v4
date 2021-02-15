import React, { useState } from 'react'
import { useStyletron } from '../../../Themes'
import { Button } from '../../Button'
import { MIcon } from '../../Icon'
import MemoSkeleton, { DocSkeleton as Skeleton, IPropTypes } from './SkeletonDoc'

export default {
    title: 'Information/Skeleton',
    component: Skeleton,
    argTypes: {
    },
    parameters: {
        docs: {
            source: {
                type: 'code' // It shows all code of story not only the button definition
            },
            description: {
                component: 'Skeletons provide cues for actions and events. These fundamental components allow users to process actions or navigate an experience.'
            }
        }
    }
}

export const Info = (args: IPropTypes) => {
    return (<Skeleton {...args} />)
}



