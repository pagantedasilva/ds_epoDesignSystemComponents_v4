import React from 'react'
import MemoProgressBar, { DocProgressBar as ProgressBar, IPropTypes } from './ProgressBarDoc'

export default {
    title: 'Components/Information/ProgressBar',
    component: ProgressBar,
    /* argTypes: {
        kind:  { table: { category: 'Theming and layout' } },
        closeable:  { table: { category: 'Theming and layout' } },
        autohide:   { table: { category: 'Theming and layout' } },
        autoHideDuration:  { table: { category: 'Theming and layout' } },
        title:  { table: { category: 'Content' } },
        text:   { table: { category: 'Content' } },
        externalLink:  { table: { category: 'Content' } },
        link:      { table: { category: 'Content' } },
        children:  { table: { category: 'Content' } },
        name:      { table: { category: 'Element attributes' } },
        key:       { table: { category: 'Element attributes' } },
        onClose:   { table: { category: 'Events' }, action: 'clicked' },
        onBlur:    { table: { category: 'Events' }, action: 'clicked' },
        onFocus:   { table: { category: 'Events' }, action: 'clicked' },
        onMouseEnter:  { table: { category: 'Events' }, action: 'clicked' },
        onMouseLeave:  { table: { category: 'Events' }, action: 'clicked' },
    }, */
    parameters: {
        docs: {
            source: {
                // type: 'code' // It shows all code of story not only the button definition
            },
            description: {
                component: 'ProgressBars provide cues for actions and events. These fundamental components allow users to process actions or navigate an experience.'
            }
        }
    }
}

export const Info = ({...args }: IPropTypes) => (
    <ProgressBar {...args} />
)

