import React from 'react';
import { render, fireEvent } from '@testing-library/react';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Tag } from '../';

const TagCloseable = (props: any) => {
	const [showTag, setShowTag] = React.useState(true);
	return (
		<div data-testid="tag-off-button">
			{showTag && (
				<Tag
					onClick={() => alert('onClick event')}
					onActionClick={() => setShowTag(false)}
					data-testid={props['data-testid']}
				>
					This is a tag
				</Tag>
			)}
		</div>
	);
};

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

	test('is rendered without closed button', () => {
		const TagCloseableWithTheme = wrappedWithTheme(<Tag data-testid="epo-tag-closeable" closeable={false} />);
		const { getByTestId } = render(<TagCloseableWithTheme />);
		expect(getByTestId('epo-tag-closeable')).toMatchSnapshot();
	});

	test('is rendered with closed button and onClick event', () => {
		const TagWithTheme = wrappedWithTheme(<TagCloseable data-testid="epo-tag-click" />);
		const { getByTestId } = render(<TagWithTheme />);
		const tagOff = getByTestId('tag-off-button');

		expect(tagOff).toMatchSnapshot();
		expect(tagOff).toHaveTextContent('This is a tag');
		fireEvent.click(getByTestId('tag-close-button'));
		expect(tagOff).not.toHaveTextContent('This is a tag');
	});
});
