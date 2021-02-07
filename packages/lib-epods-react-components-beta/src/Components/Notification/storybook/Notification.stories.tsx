import React from 'react'

import MemoNotification, { DocNotification as Notification, IPropTypes } from './NotificationDoc'
import '@epo/css-framework-alpha/lib/index.min.css'

export default {
    title: 'Components/Overlays/Notification',
    component: Notification,
    argTypes: {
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
    },
    parameters: {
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

