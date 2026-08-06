import { cleanup, fireEvent, getByText, render } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import React from 'react';

import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import { customTabOverrides } from '@epo/epods-react-components/lib/Components/Tabs/overrides';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { ChipTab, Tab } from '../../Tab/index';
import { ChipTabs, Tabs } from '../index';

global.ResizeObserver = class ResizeObserver {
  observe() {
    /* mocked observe method */
  }
  unobserve() {
    /* mocked unobserve method */
  }
  disconnect() {
    /* mocked disconnect method */
  }
};

Element.prototype.scroll = jest.fn();

describe('Tabs component', () => {
  const TabsWithThemeDefault = wrappedWithTheme(
    <Tabs data-testid="epo-tabs">
      <Tab title="First">Content 1</Tab>
      <Tab title="Second">Content 2</Tab>
      <Tab title="Third">Content 3</Tab>
    </Tabs>
  );

  afterEach(cleanup);

  expect.extend(toHaveNoViolations);

  // eslint-disable-next-line
  test.skip('has no a11y errors', async () => {
    const { container } = render(<TabsWithThemeDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    const { getByTestId } = render(<TabsWithThemeDefault />);
    expect(getByTestId('epo-tabs')).toMatchSnapshot();
  });

  test('while the user navigates through tabs and checks active tab', () => {
    const TabsWithTheme = wrappedWithTheme(
      <Tabs data-testid="epo-tabs-navigate">
        <Tab title="First">Content 1</Tab>
        <Tab title="Second">Content 2</Tab>
        <Tab title="Third">Content 3</Tab>
      </Tabs>
    );

    const { getByTestId } = render(<TabsWithTheme />);
    const tabsTestId = getByTestId('epo-tabs-navigate');

    expect(getByText(tabsTestId, 'First')).toHaveAttribute('aria-selected', 'true');
    expect(getByText(tabsTestId, 'Second')).toHaveAttribute('aria-selected', 'false');
    expect(getByText(tabsTestId, 'Third')).toHaveAttribute('aria-selected', 'false');
    fireEvent.click(getByText(tabsTestId, 'Second'));
    expect(getByText(tabsTestId, 'First')).toHaveAttribute('aria-selected', 'false');
    expect(getByText(tabsTestId, 'Second')).toHaveAttribute('aria-selected', 'true');
    expect(getByText(tabsTestId, 'Third')).toHaveAttribute('aria-selected', 'false');
    fireEvent.click(getByText(tabsTestId, 'Third'));
    expect(getByText(tabsTestId, 'First')).toHaveAttribute('aria-selected', 'false');
    expect(getByText(tabsTestId, 'Second')).toHaveAttribute('aria-selected', 'false');
    expect(getByText(tabsTestId, 'Third')).toHaveAttribute('aria-selected', 'true');
  });

  test('is rendered with icons', () => {
    const TabsWithTheme = wrappedWithTheme(
      <Tabs data-testid="epo-tabs-icon">
        <Tab title="First" artwork={() => <MIcon icon="open_in_new" size="18px" />}>
          Content 1
        </Tab>
        <Tab title="Second" artwork={() => <MIcon icon="open_in_new" size="18px" />}>
          Content 2
        </Tab>
        <Tab title="Third" artwork={() => <MIcon icon="open_in_new" size="18px" />}>
          Content 3
        </Tab>
      </Tabs>
    );
    const { getByTestId } = render(<TabsWithTheme />);
    expect(getByTestId('epo-tabs-icon')).toMatchSnapshot();
  });
});

describe('ChipTabs component', () => {
  const ChipTabsWithThemeDefault = wrappedWithTheme(
    <ChipTabs data-testid="epo-tabs">
      <ChipTab title="First">Content 1</ChipTab>
      <ChipTab title="Second">Content 2</ChipTab>
      <ChipTab title="Third">Content 3</ChipTab>
    </ChipTabs>
  );

  afterEach(cleanup);

  expect.extend(toHaveNoViolations);

  // eslint-disable-next-line
  test.skip('has no a11y errors', async () => {
    const { container } = render(<ChipTabsWithThemeDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    const { getByTestId } = render(<ChipTabsWithThemeDefault />);
    expect(getByTestId('epo-tabs')).toMatchSnapshot();
  });

  test('is rendered with icons', () => {
    const ChipTabsWithTheme = wrappedWithTheme(
      <ChipTabs data-testid="epo-tabs-icon">
        <ChipTab title="First" artwork={() => <MIcon icon="open_in_new" size="18px" />}>
          Content 1
        </ChipTab>
        <ChipTab title="Second" artwork={() => <MIcon icon="open_in_new" size="18px" />}>
          Content 2
        </ChipTab>
        <ChipTab title="Third" artwork={() => <MIcon icon="open_in_new" size="18px" />}>
          Content 3
        </ChipTab>
      </ChipTabs>
    );
    const { getByTestId } = render(<ChipTabsWithTheme />);
    expect(getByTestId('epo-tabs-icon')).toMatchSnapshot();
  });
});

describe('Custom tab overrides', () => {
  test('minimal props', () => {
    const custTab = customTabOverrides(
      {
        value: '',
        title: undefined,
      },
      'default',
      'white'
    );

    expect(custTab).not.toBeNull();
  });

  test('item.content defined', () => {
    const custTab = customTabOverrides(
      {
        value: '',
        title: undefined,
        content: 'example',
      },
      'default',

      'white'
    );

    expect(custTab).not.toBeNull();
  });

  test('item.size defined', () => {
    const custTab = customTabOverrides(
      {
        value: '',
        title: undefined,
        size: 'default',
      },
      'default',
      'white'
    );

    expect(custTab).not.toBeNull();
  });

  test('call style and component', () => {
    const custTab = customTabOverrides(
      {
        value: '',
        title: undefined,
        size: 'default',
      },
      'default',
      'white'
    );

    expect(custTab).not.toBeNull();
    expect(custTab.TabPanel.component?.()).toBeNull();
  });
});
