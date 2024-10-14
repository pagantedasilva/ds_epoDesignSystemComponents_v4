import { cleanup, fireEvent, getByText, render } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import React from 'react';

import { MIcon } from '../../../../../lib-epods-react-components/lib/Components/Icon/index';
import { customTabOverrides } from '../../../../../lib-epods-react-components/lib/Components/Tabs/overrides';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { ChipTab, Tab } from '../../Tab/index';
import { ChipTabs, Tabs } from '../index';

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

  test('has no a11y errors', async () => {
    const { container } = render(<TabsWithThemeDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    const { getByTestId } = render(<TabsWithThemeDefault />);
    expect(getByTestId('epo-tabs')).toMatchSnapshot();
  });

  xtest('while the user navigates through tabs and checks active tab', () => {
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

  test('is rendered with arrows', () => {
    const TabsWithTheme = wrappedWithTheme(
      <div style={{ width: '600px' }}>
        <Tabs data-testid="epo-tabs" initTab={9} arrows>
          <Tab title="First">Content 1</Tab>
          <Tab title="Second">Content 2</Tab>
          <Tab title="Third">Content 3</Tab>
          <Tab title="Forth">Content 4</Tab>
          <Tab title="Fifth">Content 5</Tab>
          <Tab title="Sixth">Content 6</Tab>
          <Tab title="Seventh">Content 7</Tab>
          <Tab title="Eighth">Content 8</Tab>
          <Tab title="Ninth">Content 9</Tab>
          <Tab title="Tenth">Content 10</Tab>
          <Tab title="Eleventh">Content 11</Tab>
          <Tab title="Twelfth">Content 12</Tab>
          <Tab title="Thirteenth">Content 13</Tab>
          <Tab title="Fourteenth">Content 14</Tab>
          <Tab title="Fifteenth">Content 15</Tab>
          <Tab title="Sixteenth">Content 16</Tab>
          <Tab title="Seventeenth">Content 17</Tab>
        </Tabs>
      </div>
    );
    const { container } = render(<TabsWithTheme />);
    expect(container.querySelector('.icon-navigate_before')).toBeInTheDocument();
    expect(container.querySelector('.icon-navigate_next')).toBeInTheDocument();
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

  test('has no a11y errors', async () => {
    const { container } = render(<ChipTabsWithThemeDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    const { getByTestId } = render(<ChipTabsWithThemeDefault />);
    expect(getByTestId('epo-tabs')).toMatchSnapshot();
  });

  xtest('while the user navigates through tabs and checks active tab', () => {
    const ChipTabsWithTheme = wrappedWithTheme(
      <ChipTabs data-testid="epo-tabs-navigate">
        <ChipTab title="First">Content 1</ChipTab>
        <ChipTab title="Second">Content 2</ChipTab>
        <ChipTab title="Third">Content 3</ChipTab>
      </ChipTabs>
    );

    const { getByTestId } = render(<ChipTabsWithTheme />);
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

  test('is rendered with arrows', () => {
    const ChipTabsWithTheme = wrappedWithTheme(
      <div style={{ width: '600px' }}>
        <ChipTabs data-testid="epo-tabs" initTab={9} arrows>
          <ChipTab title="First">Content 1</ChipTab>
          <ChipTab title="Second">Content 2</ChipTab>
          <ChipTab title="Third">Content 3</ChipTab>
          <ChipTab title="Forth">Content 4</ChipTab>
          <ChipTab title="Fifth">Content 5</ChipTab>
          <ChipTab title="Sixth">Content 6</ChipTab>
          <ChipTab title="Seventh">Content 7</ChipTab>
          <ChipTab title="Eighth">Content 8</ChipTab>
          <ChipTab title="Ninth">Content 9</ChipTab>
          <ChipTab title="Tenth">Content 10</ChipTab>
          <ChipTab title="Eleventh">Content 11</ChipTab>
          <ChipTab title="Twelfth">Content 12</ChipTab>
          <ChipTab title="Thirteenth">Content 13</ChipTab>
          <ChipTab title="Fourteenth">Content 14</ChipTab>
          <ChipTab title="Fifteenth">Content 15</ChipTab>
          <ChipTab title="Sixteenth">Content 16</ChipTab>
          <ChipTab title="Seventeenth">Content 17</ChipTab>
        </ChipTabs>
      </div>
    );
    const { container } = render(<ChipTabsWithTheme />);
    expect(container.querySelector('.icon-navigate_before')).toBeInTheDocument();
    expect(container.querySelector('.icon-navigate_next')).toBeInTheDocument();
  });
});

test('is rendered without first arrow', () => {
  const TabsWithTheme = wrappedWithTheme(
    <div style={{ width: '600px' }}>
      <Tabs data-testid="epo-tabs" arrows>
        <Tab title="First">Content 1</Tab>
        <Tab title="Second">Content 2</Tab>
        <Tab title="Third">Content 3</Tab>
        <Tab title="Forth">Content 4</Tab>
        <Tab title="Fifth">Content 5</Tab>
        <Tab title="Sixth">Content 6</Tab>
        <Tab title="Seventh">Content 7</Tab>
        <Tab title="Eighth">Content 8</Tab>
        <Tab title="Ninth">Content 9</Tab>
        <Tab title="Tenth">Content 10</Tab>
        <Tab title="Eleventh">Content 11</Tab>
        <Tab title="Twelfth">Content 12</Tab>
        <Tab title="Thirteenth">Content 13</Tab>
      </Tabs>
    </div>
  );
  const { container } = render(<TabsWithTheme />);
  expect(container.querySelector('.icon-navigate_before')).toBeNull();
  expect(container.querySelector('.icon-navigate_next')).toBeInTheDocument();
});

test('is rendered without last arrow', () => {
  const TabsWithTheme = wrappedWithTheme(
    <div style={{ width: '600px' }}>
      <Tabs data-testid="epo-tabs" initTab={12} arrows>
        <Tab title="First">Content 1</Tab>
        <Tab title="Second">Content 2</Tab>
        <Tab title="Third">Content 3</Tab>
        <Tab title="Forth">Content 4</Tab>
        <Tab title="Fifth">Content 5</Tab>
        <Tab title="Sixth">Content 6</Tab>
        <Tab title="Seventh">Content 7</Tab>
        <Tab title="Eighth">Content 8</Tab>
        <Tab title="Ninth">Content 9</Tab>
        <Tab title="Tenth">Content 10</Tab>
        <Tab title="Eleventh">Content 11</Tab>
        <Tab title="Twelfth">Content 12</Tab>
        <Tab title="Thirteenth">Content 13</Tab>
      </Tabs>
    </div>
  );
  const { container } = render(<TabsWithTheme />);
  expect(container.querySelector('.icon-navigate_before')).toBeInTheDocument();
  expect(container.querySelector('.icon-navigate_next')).toBeNull();
});

describe('Custom tab overrides', () => {
  test.skip('minimal props', () => {
    const custTab = customTabOverrides(
      {
        value: '',
        title: undefined,
      },
      'default',
      'white'
    );

    expect(custTab).not.toEqual(null);
  });

  test.skip('item.content defined', () => {
    const custTab = customTabOverrides(
      {
        value: '',
        title: undefined,
        content: 'example',
      },
      'default',

      'white'
    );

    expect(custTab).not.toEqual(null);
  });

  test.skip('item.content defined', () => {
    const custTab = customTabOverrides(
      {
        value: '',
        title: undefined,
        content: 'example',
      },
      'default',
      'white'
    );

    expect(custTab).not.toEqual(null);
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

    expect(custTab).not.toEqual(null);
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

    expect(custTab).not.toEqual(null);
    expect(custTab.TabPanel.component?.()).toBeNull();
  });
});
