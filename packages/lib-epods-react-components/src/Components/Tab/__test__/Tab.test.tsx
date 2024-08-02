import React from 'react';
import { fireEvent, render, screen, cleanup } from '@testing-library/react';
import { toHaveNoViolations } from 'jest-axe';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { EpoTab as Tab } from '../index';
import { View } from '../view';
import { Tabs } from '../../Tabs/index';

describe('Unique Tab Component in a Tabs father component', () => {
  const TabsWithThemeDefault = wrappedWithTheme(
    <div className="tab-base">
      <Tabs>
        <Tab title="First">Content 1</Tab>
      </Tabs>
    </div>
  );

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('is rendered', () => {
    const { container } = render(<TabsWithThemeDefault />);
    expect(container.querySelector('button[data-baseweb="tab"]')).toBeInTheDocument();
    screen.getByText('First', { selector: 'button[data-baseweb="tab"]' });
  });

  test('click and child is displayed', () => {
    const { container } = render(<TabsWithThemeDefault />);
    const tab = container.querySelector('button[data-baseweb="tab"]');
    expect(tab).toBeInTheDocument();

    if (tab) {
      fireEvent.click(tab);
    }
    screen.getByText('Content 1', { selector: 'div' });
  });
});

describe('Unique Tab Component', () => {
  const TabsWithThemeDefault = wrappedWithTheme(
    <div className="tab-base">
      <View title="First">Content 1</View>
    </div>
  );

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('is not rendered', () => {
    const { container } = render(<TabsWithThemeDefault />);
    expect(container.querySelector('.tab-base')).toBeInTheDocument();
    var baseComponentChildren = document.querySelectorAll('.tab-base > *');
    expect(baseComponentChildren).toHaveLength(0);
  });
});

describe('Unique Tab Component with allowed set to true', () => {
  const TabsWithThemeDefault = wrappedWithTheme(
    <div className="tab-base">
      <Tab title="First" allowed={true}>
        Content 1
      </Tab>
    </div>
  );

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('is not rendered', () => {
    const { container } = render(<TabsWithThemeDefault />);
    expect(container.querySelector('.tab-base')).toBeInTheDocument();
    var items = document.querySelectorAll('.tab-base > *');
    expect(items).toHaveLength(0);
  });
});

describe('Unique Tab Component with allowed set to false', () => {
  const TabsWithThemeDefault = wrappedWithTheme(
    <div className="tab-base">
      <Tab title="First" allowed={false}>
        Content 1
      </Tab>
    </div>
  );

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('is not rendered', () => {
    const { container } = render(<TabsWithThemeDefault />);
    expect(container.querySelector('.tab-base')).toBeInTheDocument();
    var items = document.querySelectorAll('.tab-base > *');
    expect(items).toHaveLength(0);
  });
});

describe('Unique View Component with overrides', () => {
  const TabsWithThemeDefault = wrappedWithTheme(
    <div className="tab-base">
      <View
        overrides={{
          Tab: {
            style: {
              backgroundColor: 'purple',
            },
          },
        }}
      >
        Content 1
      </View>
    </div>
  );

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('is not rendered', () => {
    const { container } = render(<TabsWithThemeDefault />);
    expect(container.querySelector('.tab-base')).toBeInTheDocument();
    var items = document.querySelectorAll('.tab-base > *');
    expect(items).toHaveLength(0);
  });
});
