// import { text } from '@storybook/addon-knobs';

export default { title: 'Notification' };

export const infoNotification = () =>
	`<h2>&nbsp;&nbsp;&nbsp;Info Notification</h2>
    <hr />
    <epo-notification theme="info" text="Info notification"></epo-notification>`;

export const warningNotification = () =>
	`<h2>&nbsp;&nbsp;&nbsp;Warning Notification</h2>
    <hr />
    <epo-notification theme="warning" text="Warning notification"></epo-notification>`;

export const errorNotification = () =>
	`<h2>&nbsp;&nbsp;&nbsp;Error Notification</h2>
    <hr />
    <epo-notification theme="error" text="Error notification"></epo-notification>`;
