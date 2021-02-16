import React from 'react'

import MemoNotification, { DocNotification as Notification, IPropTypes } from './NotificationDoc'
import '@epo/css-framework-alpha/lib/index.min.css'

export default {
    title: 'Overlays/Notification',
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
        onClose:   { table: { category: 'Events' }, action: 'onClose' },
        onBlur:    { table: { category: 'Events' }, action: 'onBlur' },
        onFocus:   { table: { category: 'Events' }, action: 'onFocus' },
        onMouseEnter:  { table: { category: 'Events' }, action: 'onMouseEnter' },
        onMouseLeave:  { table: { category: 'Events' }, action: 'onMouseLeave' },
    },
    parameters: {
        docs: {
            source: {
                ///type: 'code' // It shows all code of story not only the button definition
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

export const Success = ({
    text = "User communication coming from the system or from another user, i.e: inbox message",
    externalLink = { text: 'External action', action: () => alert('click') },
    link = { text: 'Link action', url: 'https://en.wikipedia.org/wiki/Hyperlink' },
    ...args }: IPropTypes) => (
    <Notification {...args} kind="positive" text={text} externalLink={externalLink} link={link} />
)

export const Warning = ({
    text = "User communication coming from the system or from another user, i.e: inbox message",
    externalLink = { text: 'External action', action: () => alert('click') },
    link = { text: 'Link action', url: 'https://en.wikipedia.org/wiki/Hyperlink' },
    ...args }: IPropTypes) => (
    <Notification {...args} kind="warning" text={text} externalLink={externalLink} link={link} />
)

export const Error = ({
    text = "User communication coming from the system or from another user, i.e: inbox message",
    externalLink = { text: 'External action', action: () => alert('click') },
    link = { text: 'Link action', url: 'https://en.wikipedia.org/wiki/Hyperlink' },
    ...args }: IPropTypes) => (
    <Notification {...args} kind="negative" text={text} externalLink={externalLink} link={link} />
)

export const Neutral = ({
    text = "User communication coming from the system or from another user, i.e: inbox message",
    externalLink = { text: 'External action', action: () => alert('click') },
    link = { text: 'Link action', url: 'https://en.wikipedia.org/wiki/Hyperlink' },
    ...args }: IPropTypes) => (
    <Notification {...args} kind="neutral" text={text} externalLink={externalLink} link={link} />
)

export const MaxLength = ({
    text = 'Max text length: 150 characters (includes title, message and link text). If text length is more than 150 characters, we will show it with ellipsis. Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
    externalLink = { text: 'External action', action: () => alert('click') },
    link = { text: 'Link action', url: 'https://en.wikipedia.org/wiki/Hyperlink' },
    ...args }: IPropTypes) => (
    <Notification {...args} text={text} externalLink={externalLink} link={link} />
)

export const Autohide = ({
    text = "User communication coming from the system or from another user, i.e: inbox message",
    externalLink = { text: 'External action', action: () => alert('click') },
    link = { text: 'Link action', url: 'https://en.wikipedia.org/wiki/Hyperlink' },
    ...args }: IPropTypes) => (
    <>
    <Notification
        text={'Here is a clear explanation of the message props: autohide'}
        kind="info"
        autohide
        externalLink={{ text: 'External action', action: () => alert('click') }}
        link={{ text: 'Link action', url: 'https://en.wikipedia.org/wiki/Hyperlink' }}
    />
    <Notification
        text={'Here is a clear explanation of the message props: autohide'}
        kind="negative"
        autohide
        externalLink={{ text: 'External action', action: () => alert('click') }}
        link={{ text: 'Link action', url: 'https://en.wikipedia.org/wiki/Hyperlink' }}
    />
    <Notification
        text={'Here is a clear explanation of the message props: autohide duration= 10000'}
        kind="warning"
        autohide
        autoHideDuration={10000}
        externalLink={{ text: 'External action', action: () => alert('click') }}
        link={{ text: 'Link action', url: 'https://en.wikipedia.org/wiki/Hyperlink' }}
    />
    <Notification
        text={'Here is a clear explanation of the message props: autohide duration= 20000'}
        kind="positive"
        autohide
        autoHideDuration={20000}
        externalLink={{ text: 'External action', action: () => alert('click') }}
        link={{ text: 'Link action', url: 'https://en.wikipedia.org/wiki/Hyperlink' }}
    />
    </>
)

export const noActions = ({
    text = "User communication coming from the system or from another user, i.e: inbox message",
    externalLink, link, ...args }: IPropTypes) => (
    <Notification {...args} text={text}  />
)


