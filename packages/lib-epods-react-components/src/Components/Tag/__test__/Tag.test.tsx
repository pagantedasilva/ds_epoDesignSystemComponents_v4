import React from 'react';
import { render, fireEvent, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Tag, TagProps } from '../';

const TagCloseable = (props: TagProps) => {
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
  const TagWithThemeDefault = wrappedWithTheme(<Tag data-testid="epo-tag" />);

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  xtest('has no a11y errors', async () => {
    const { container } = render(<TagWithThemeDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    const { getByTestId } = render(<TagWithThemeDefault />);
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

  test('is rendered compact size', () => {
    const TagWithTheme = wrappedWithTheme(<Tag data-testid="epo-tag" size="compact" />);
    const { getByTestId } = render(<TagWithTheme />);

    expect(getByTestId('epo-tag')).toMatchSnapshot();
  });
});
