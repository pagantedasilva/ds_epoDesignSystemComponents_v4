import React from 'react';
import { render, fireEvent } from '@testing-library/react';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Tag } from '../';

describe('Tag component', () => {
	test('is rendered', () => {
		const TagWithTheme = wrappedWithTheme(<Tag data-testid="epo-tag" />);
		const { getByTestId } = render(<TagWithTheme />);
		expect(getByTestId('epo-tag')).toMatchSnapshot();
	});

	test('is rendered in disabled mode', () => {
		const TagDisabledWithTheme = wrappedWithTheme(<Tag data-testid="epo-tag-disabled" disabled />);
		const { getByTestId } = render(<TagDisabledWithTheme />);
		expect(getByTestId('epo-tag-disabled')).toMatchSnapshot();
	});

	xtest('is rendered with closed button and onClick event', async () => {
		// TO BE DONE
		const onClose = jest.fn();
		const TagWithTheme = wrappedWithTheme(<Tag data-testid="epo-tag">This is a tag</Tag>);
		const { container } = render(<TagWithTheme />);

		const containerSelector = container.querySelector('.epo-gsb-cd');

		// await fireEvent.click(containerSelector);
		expect(onClose).toBeCalled();
	});

	test('is rendered without closed button', () => {
		const TagCloseableWithTheme = wrappedWithTheme(<Tag data-testid="epo-tag-closeable" closeable={false} />);
		const { getByTestId } = render(<TagCloseableWithTheme />);
		expect(getByTestId('epo-tag-closeable')).toMatchSnapshot();
	});
});
