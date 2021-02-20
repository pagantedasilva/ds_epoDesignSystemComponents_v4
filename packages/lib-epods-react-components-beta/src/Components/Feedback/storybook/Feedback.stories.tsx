import React from 'react'

import MemoFeedback, { DocFeedback as Feedback, IPropTypes } from './FeedbackDoc'
import '@epo/css-framework-alpha/lib/index.min.css'


export default {
    title: 'Overlays/Feedback',
    component: Feedback,
    argTypes: {
        kind:  { table: { category: 'Theming and layout' } },
        closeable:  { table: { category: 'Theming and layout' } },
        autoHideDuration:  { table: { category: 'Theming and layout' } },
        title:  { table: { category: 'Content' } },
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
        actions: {
            //argTypesRegex: '^on.*',
            //handles: ['mouseover', 'click .btn'],
        },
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

export const Info = ({text = "Feedback message", ...args}: IPropTypes) => (
    <Feedback {...args} title="Custom title:" text={text} />
)
export const Success = ({text = "Feedback message", ...args}: IPropTypes) => (
    <Feedback {...args} text={text} kind="positive" />
)
export const Warning = ({text = "Feedback message", ...args}: IPropTypes) => (
    <Feedback {...args} text={text} kind="warning" />
)
export const Error = ({text = "Feedback message", ...args}: IPropTypes) => (
    <Feedback {...args} text={text} kind="negative" />
)
export const Link = ({text = "Feedback message", link, ...args}: IPropTypes) => (
    <Feedback {...args} text={text} kind="negative"
    link={{ text: `Undo`, url: '#' }} />
)
export const Autohide = ({text = "Feedback message", ...args}: IPropTypes) => (
    <>
		<Feedback text={'Here is a clear explanation of the message props: autohide duration= 10000'}
			autoHideDuration={10000} kind="info" />
		<br />
		<Feedback text={'Here is a clear explanation of the message props: autohide duration= 10000'}
			autoHideDuration={10000} kind="negative" />
		<br />
		<Feedback text={'Here is a clear explanation of the message props: autohide duration= 10000'}
			kind="warning" autoHideDuration={10000}
		/>
		<br />
		<Feedback text={'Here is a clear explanation of the message props: autohide duration= 20000'}
			kind="positive" autoHideDuration={20000}
		/>
	</>
)
export const LongText = ({text, ...args}: IPropTypes) => (
    <Feedback {...args} 
    link={{ text: `Undo`, url: 'https://en.wikipedia.org/wiki/Hyperlink' }}
    text={
        'Max text length: 150 characters (includes title, message and link text). If text length is more than 150 characters, we will show it with ellipsis. Lorem Ipsum is simply dummy text of the printing and typesetting industry. Max text length: 150 characters (includes title, message and link text). If text length is more than 150 characters, we will show it with ellipsis. Lorem Ipsum is simply dummy text of the printing and typesetting industry.'
    } />
)