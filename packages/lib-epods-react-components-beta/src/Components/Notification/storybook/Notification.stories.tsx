import React from 'react'

import MemoNotification, { DocNotification as Notification, IPropTypes } from './NotificationDoc'
import '@epo/css-framework-alpha/lib/index.min.css'

export default {
    title: 'Components/Overlays/Notification',
    component: Notification,
    // argTypes: { onClick: { action: 'clicked' } }
    // argTypes: {
    //     theme:      { table: { category: 'Theming and layout' } },
    //     isSelected: { table: { category: 'Theming and layout' } },
    //     disabled:   { table: { category: 'Theming and layout' } },
    //     type:       { table: { category: 'Theming and layout' } },
    //     isLoading:  { table: { category: 'Theming and layout' } },
    //     spacing:    { table: { category: 'Theming and layout' } },
    //     text:       { table: { category: 'Content' } },
    //     iconBefore: { table: { category: 'Content' } },
    //     iconAfter:  { table: { category: 'Content' } },
    //     onClick:    { table: { category: 'Events' }, action: 'clicked' },
    //     onFocus:    { table: { category: 'Events' }, action: 'focused' },
    //     onBlur:     { table: { category: 'Events' }, action: 'blured' },
    //     ariaLabel:  { table: { category: 'Element attributes' } },
    //     'aria-*':   { table: { category: 'Element attributes' } },
    //     'data-*':   { table: { category: 'Element attributes' } },
    //     id:         { table: { category: 'Element attributes' } },
    //     name:       { table: { category: 'Element attributes' } },
    //     href:       { table: { category: 'Routing' } },
    //     target:     { table: { category: 'Routing' } },
    // },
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
                component: 'Notifications provide cues for actions and events. These fundamental components allow users to process actions or navigate an experience.'
            }
        }
    }
}

export const Info = ({
    text = "User communication coming from the system or from another user, i.e: inbox message",
    externalLink = { text: 'External action', action: () => alert('click') },
    link = { text: 'Link action', url: 'https://en.wikipedia.org/wiki/Hyperlink' },
    ...args }: IPropTypes) => (
    <Notification {...args} text={text} externalLink={externalLink} link={link} />
)

