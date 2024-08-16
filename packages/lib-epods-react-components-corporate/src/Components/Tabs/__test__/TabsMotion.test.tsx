import { cleanup, fireEvent, getByText, render } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import React from 'react';

import { MIcon } from '../../../../../lib-epods-react-components/lib/Components/Icon/index';
import { customTabOverrides } from '../../../../../lib-epods-react-components/lib/Components/Tabs/overrides';
import { SIZE, TYPE } from '../../../../../lib-epods-react-components/src/Components/Tabs/types';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Tab } from '../../Tab/index';
import { Tabs } from '../index';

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

describe('Tabs-motion component', () => {
  const type = TYPE;
  const size = SIZE;

  test('type constant', () => {
    expect(type.select).toBe('select');
    expect(type.search).toBe('search');
  });

  test('size constant', () => {
    expect(size.default).toBe('default');
    expect(size.compact).toBe('compact');
    expect(size.large).toBe('large');
  });
});

describe('Custom tab overrides', () => {
  test('minimal props', () => {
    const custTab = customTabOverrides(
      {
        value: '',
        title: undefined,
      },
      undefined,
      'white'
    );

    expect(custTab).not.toEqual(null);
  });

  test('item.content defined', () => {
    const custTab = customTabOverrides(
      {
        value: '',
        title: undefined,
        content: 'example',
      },
      undefined,
      'white'
    );

    expect(custTab).not.toEqual(null);
  });

  test('item.content defined', () => {
    const custTab = customTabOverrides(
      {
        value: '',
        title: undefined,
        content: 'example',
      },
      undefined,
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
