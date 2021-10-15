import React from 'react';
import { render, screen } from '@testing-library/react';

import { Notification } from '..';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

const text = 'User communication coming from the system or from another user, i.e., inbox message';
const externalLink = { text: 'Take action', action: () => alert('click') };
const link = { text: 'Open page', url: 'http://www.test.com' };

describe('Notification component', () => {
	test('is rendered', () => {
		const NotificationWithTheme = wrappedWithTheme(
			<Notification text={text} externalLink={externalLink} link={link} data-testid="epo-notification" />,
		);

		render(<NotificationWithTheme />);
		expect(screen.getByText(text)).toBeInTheDocument();
		expect(screen.getByText(externalLink.text)).toBeInTheDocument();
		expect(screen.getByText(link.text)).toBeInTheDocument();
	});

	test('is text max length of 200 characters', () => {
		const longText =
			'01234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012hundredOVERFLOW';
		const NotificationWithTheme = wrappedWithTheme(
			<Notification
				theme="positive"
				text={longText}
				externalLink={externalLink}
				link={link}
				data-testid="epo-notification"
			/>,
		);

		render(<NotificationWithTheme />);
		expect(screen.queryByText(longText)).not.toBeInTheDocument();
	});

	test('is autohide', async () => {
		jest.setTimeout(1000);
		const NotificationWithTheme = wrappedWithTheme(
			<Notification
				text={'Here is a clear explanation of the message props: autohide duration = 100'}
				theme="positive"
				autoHideDuration={100}
				externalLink={externalLink}
				link={link}
				data-testid="epo-notification"
			/>,
		);

		render(<NotificationWithTheme />);
		expect(
			screen.getByText('Here is a clear explanation of the message props: autohide duration = 100'),
		).toBeInTheDocument();
		await new Promise(r => setTimeout(r, 1000));
		expect(screen.queryByTestId('epo-notification')).toBeNull();
	});
});
