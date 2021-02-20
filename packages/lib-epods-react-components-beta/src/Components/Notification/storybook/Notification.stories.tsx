import React from 'react'

import MemoNotification, { DocNotification as Notification, IPropTypes } from './NotificationDoc'
import '@epo/css-framework-alpha/lib/index.min.css'

export default {
    title: 'Overlays/Notification',
    component: Notification,
    argTypes: {
        kind:  { table: { category: 'Theming and layout' } },
        closeable:  { table: { category: 'Theming and layout' } },
        autoHideDuration:  { table: { category: 'Theming and layout' } },
        text:   { table: { category: 'Content' } },
        externalLink:  { table: { category: 'Content' } },
        link:      { table: { category: 'Content' } },
        children:  { table: { category: 'Content' } },
        onClose:   { table: { category: 'Events' }, action: 'onClose' },
        onBlur:    { table: { category: 'Events' }, action: 'onBlur' },
        onFocus:   { table: { category: 'Events' }, action: 'onFocus' },
        onMouseEnter:  { table: { category: 'Events' }, action: 'onMouseEnter' },
        onMouseLeave:  { table: { category: 'Events' }, action: 'onMouseLeave' },
        'aria-attrs': { table: { category: 'Generic attributes' } },
        'data-attra': { table: { category: 'Generic attributes' } },
        id: { table: { category: 'Generic attributes' } },
        className: { table: { category: 'Generic attributes' } },
        HtmlKey: { table: { category: 'Generic attributes' } },
        HtmlRef: { table: { category: 'Generic attributes' } },
        HtmlTitle: { table: { category: 'Generic attributes' } },
        key:       { table: { category: 'React attributes' } },
    },
    parameters: {
        docs: {
            source: {
                ///type: 'code' // It shows all code of story not only the button definition
            },
            description: {
                component: ''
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
    <Notification {...args} theme="positive" text={text} externalLink={externalLink} link={link} />
)

export const Warning = ({
    text = "User communication coming from the system or from another user, i.e: inbox message",
    externalLink = { text: 'External action', action: () => alert('click') },
    link = { text: 'Link action', url: 'https://en.wikipedia.org/wiki/Hyperlink' },
    ...args }: IPropTypes) => (
    <Notification {...args} theme="warning" text={text} externalLink={externalLink} link={link} />
)

export const Error = ({
    text = "User communication coming from the system or from another user, i.e: inbox message",
    externalLink = { text: 'External action', action: () => alert('click') },
    link = { text: 'Link action', url: 'https://en.wikipedia.org/wiki/Hyperlink' },
    ...args }: IPropTypes) => (
    <Notification {...args} theme="negative" text={text} externalLink={externalLink} link={link} />
)

export const Neutral = ({
    text = "User communication coming from the system or from another user, i.e: inbox message",
    externalLink = { text: 'External action', action: () => alert('click') },
    link = { text: 'Link action', url: 'https://en.wikipedia.org/wiki/Hyperlink' },
    ...args }: IPropTypes) => (
    <Notification {...args} theme="neutral" text={text} externalLink={externalLink} link={link} />
)

export const MaxLength = ({
    text = 'Max text length: 200 characters. If text length is more than 200 characters, the text will be cut. Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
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
        theme="info"
        externalLink={{ text: 'External action', action: () => alert('click') }}
        link={{ text: 'Link action', url: 'https://en.wikipedia.org/wiki/Hyperlink' }}
    />
    <Notification
        text={'Here is a clear explanation of the message props: autohide'}
        theme="negative"
        externalLink={{ text: 'External action', action: () => alert('click') }}
        link={{ text: 'Link action', url: 'https://en.wikipedia.org/wiki/Hyperlink' }}
    />
    <Notification
        text={'Here is a clear explanation of the message props: autohide duration= 10000'}
        theme="warning"
        autoHideDuration={10000}
        externalLink={{ text: 'External action', action: () => alert('click') }}
        link={{ text: 'Link action', url: 'https://en.wikipedia.org/wiki/Hyperlink' }}
    />
    <Notification
        text={'Here is a clear explanation of the message props: autohide duration= 20000'}
        theme="positive"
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


