import React from 'react';
import { render, cleanup } from '@testing-library/react';
import { LINK_AS } from '../types';
import { axe, toHaveNoViolations } from 'jest-axe';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Link } from '../';

describe('Link component', () => {
  const LinkWithThemeDefault = wrappedWithTheme(<Link data-testid="epo-link" />);

  afterEach(cleanup);

  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<LinkWithThemeDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered without icon', () => {
    const { getByTestId } = render(<LinkWithThemeDefault />);
    expect(getByTestId('epo-link')).toMatchSnapshot();
  });

  test('is rendered with icon before', () => {
    const LinkWithIconBefore = wrappedWithTheme(
      <Link data-testid="epo-link" iconBefore="edit">
        Icon Before link
      </Link>
    );

    const { getByTestId } = render(<LinkWithIconBefore />);
    expect(getByTestId('epo-link')).toMatchSnapshot();
  });

  test('is rendered with icon after', () => {
    const LinkWithIconAfter = wrappedWithTheme(
      <Link data-testid="epo-link" iconAfter="edit">
        Icon After link
      </Link>
    );

    const { getByTestId } = render(<LinkWithIconAfter />);
    expect(getByTestId('epo-link')).toMatchSnapshot();
  });

  test('is rendered as a button', () => {
    const LinkAsButton = wrappedWithTheme(
      <Link data-testid="epo-link" as={LINK_AS.BUTTON}>
        Link as Button
      </Link>
    );

    const { getByTestId } = render(<LinkAsButton />);
    expect(getByTestId('epo-link')).toMatchSnapshot();
  });

  test('is rendered as an anchor', () => {
    const LinkAsAnchor = wrappedWithTheme(
      <Link data-testid="epo-link" as={LINK_AS.ANCHOR}>
        Link as Anchor
      </Link>
    );

    const { getByTestId } = render(<LinkAsAnchor />);
    expect(getByTestId('epo-link')).toMatchSnapshot();
  });

  test('is rendered underlined', () => {
    const LinkUnderlined = wrappedWithTheme(
      <Link data-testid="epo-link" isUnderlined>
        Link
      </Link>
    );

    const { getByTestId } = render(<LinkUnderlined />);

    expect(getByTestId('epo-link')).toMatchSnapshot();
  });
});
