// import { text } from '@storybook/addon-knobs';

export default { title: 'Feedback' };

export const infoFeedback = () =>
	`<h2>&nbsp;&nbsp;&nbsp;Info Feedback</h2>
    <hr />
    <epo-feedback text="Info Feedback" kind="info" duration={10000} />`;

export const errorFeedback = () =>
	`<h2>&nbsp;&nbsp;&nbsp;Error Feedback</h2>
    <hr />
    <epo-feedback text="Error Feedback" kind="error" duration={10000} />`;

export const warningFeedback = () =>
	`<h2>&nbsp;&nbsp;&nbsp;Warning Feedback</h2>
    <hr />
    <epo-feedback text="Warning Feedback" kind="warning" duration={10000} />`;

export const successFeedback = () =>
	`<h2>&nbsp;&nbsp;&nbsp;Success Feedback</h2>
    <hr />
    <epo-feedback text="Success Feedback" kind="success" duration={10000} />`;
