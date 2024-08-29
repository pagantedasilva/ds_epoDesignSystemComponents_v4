import React from 'react';
import { fireEvent, getByText, render, screen, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Tabs } from '..';
import { Tab } from '../../Tab';
import { MIcon } from '../../Icon';

import { TYPE, SIZE } from '../types';

import { customTabOverrides } from '../overrides';
import { View } from '../view';
import { Body } from 'baseui/toast';
import { tabListStyles } from '../styles';

describe('Tabs-motion component', () => {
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

describe('View file', () => {
  test('props with undefined values', () => {
    const TabsWithTheme = wrappedWithTheme(
      <div className="base">
        <View orientation={undefined} fill={undefined} initTab={undefined} activateOnFocus={undefined} size={undefined}>
          Content 1
        </View>
      </div>
    );
    const { container } = render(<TabsWithTheme />);

    expect(container.querySelector("div[data-epo*='tabs']")).toBeInTheDocument();
    screen.getByText('0', { selector: "button[data-baseweb='tab']" });
  });

  test('props with different values than default', () => {
    const TabsWithTheme = wrappedWithTheme(
      <div className="base">
        <View orientation="vertical" fill="orange" initTab={1} activateOnFocus={true} size="compact">
          Content 1
        </View>
      </div>
    );
    const { container } = render(<TabsWithTheme />);
    expect(container.querySelector("div[data-epo*='tabs']")).toBeInTheDocument();
    screen.getByText('0', { selector: "button[data-baseweb='tab']" });
  });

  test('props with items', () => {
    const items = [
      {
        content: '',
        value: '',
        title: '',
        allowed: true,
        size: 'compact',
        icon: undefined,
      },
    ];

    const TabsWithTheme = wrappedWithTheme(<View items={items}>Content 1</View>);
    const { container } = render(<TabsWithTheme />);
    expect(container.querySelector("div[data-epo*='tabs']")).toBeInTheDocument();
    screen.getByText('0', { selector: "button[data-baseweb='tab']:nth-child(1)" });
  });

  test('props with items with icon defined', () => {
    const items = [
      {
        content: '',
        value: '',
        title: '',
        allowed: true,
        size: 'compact',
        icon: 'create',
      },
    ];

    const TabsWithTheme = wrappedWithTheme(<View items={items}>Content 1</View>);
    const { container } = render(<TabsWithTheme />);
    expect(container.querySelector("div[data-epo*='tabs']")).toBeInTheDocument();
    screen.getByText('0', { selector: "button[data-baseweb='tab']:nth-child(1)" });
  });

  test('mouse enter, mouse out and click on items', () => {
    const items = [
      {
        content: 'test',
        value: '1',
        title: 'test 1',
        allowed: true,
        size: 'compact',
        icon: 'create',
      },
      {
        content: 'test2',
        value: '2',
        title: 'test 2',
        allowed: true,
        size: 'compact',
        icon: 'create',
      },
    ];

    const TabsWithTheme = wrappedWithTheme(
      <View arrows={true} items={items}>
        Content 1
      </View>
    );
    const { container } = render(<TabsWithTheme />);

    const buttonLeft = container.querySelector("button[aria-label='Scroll left']");
    const buttonRight = container.querySelector("button[aria-label='Scroll right']");

    expect(buttonLeft).toBeNull();
    expect(buttonRight).toBeInTheDocument();

    if (buttonRight) {
      fireEvent.mouseEnter(buttonRight);
      fireEvent.mouseLeave(buttonRight);
      fireEvent.click(buttonRight);
    }

    if (buttonLeft) {
      fireEvent.mouseEnter(buttonLeft);
      fireEvent.mouseLeave(buttonLeft);
      fireEvent.click(buttonLeft);
    }

    expect(container.querySelector("div[data-epo*='tabs']")).toBeInTheDocument();
    screen.getByText('test 1', { selector: "button[data-baseweb='tab']:nth-child(1)" });
    screen.getByText('test 2', { selector: "button[data-baseweb='tab']:nth-child(2)" });
  });

  test('props with items with reverse defined as true', () => {
    const items = [
      {
        content: 'test',
        value: '1',
        title: 'test 1',
        allowed: true,
        size: 'compact',
        icon: 'create',
      },
      {
        content: 'test2',
        value: '2',
        title: 'test 2',
        allowed: true,
        size: 'compact',
        icon: 'create',
      },
    ];

    const TabsWithTheme = wrappedWithTheme(
      <View arrows={true} initTab={1} items={items} reverse={true}>
        Content 1
      </View>
    );
    const { container } = render(<TabsWithTheme />);

    const buttonLeft = container.querySelector("button[aria-label='Scroll left']");
    const buttonRight = container.querySelector("button[aria-label='Scroll right']");

    expect(buttonLeft).toBeInTheDocument();
    expect(buttonRight).toBeNull();

    expect(container.querySelector("div[data-epo*='tabs']")).toBeInTheDocument();
    screen.getByText('test 1', { selector: "button[data-baseweb='tab']:nth-child(1)" });
    screen.getByText('test 2', { selector: "button[data-baseweb='tab']:nth-child(2)" });
  });

  test('props with items with reverse defined as false', () => {
    const items = [
      {
        content: 'test',
        value: '1',
        title: 'test 1',
        allowed: true,
        size: 'compact',
        icon: 'create',
      },
      {
        content: 'test2',
        value: '2',
        title: 'test 2',
        allowed: true,
        size: 'compact',
        icon: 'create',
      },
    ];

    const TabsWithTheme = wrappedWithTheme(
      <View arrows={true} items={items} reverse={false}>
        Content 1
      </View>
    );
    const { container } = render(<TabsWithTheme />);

    const buttonLeft = container.querySelector("button[aria-label='Scroll left']");
    const buttonRight = container.querySelector("button[aria-label='Scroll right']");

    expect(buttonLeft).toBeNull();
    expect(buttonRight).toBeInTheDocument();

    expect(container.querySelector("div[data-epo*='tabs']")).toBeInTheDocument();
    screen.getByText('test 1', { selector: "button[data-baseweb='tab']:nth-child(1)" });
    screen.getByText('test 2', { selector: "button[data-baseweb='tab']:nth-child(2)" });
  });

  test('props with items with reverse undefined', () => {
    const items = [
      {
        content: 'test',
        value: '1',
        title: 'test 1',
        allowed: true,
        size: 'compact',
        icon: 'create',
      },
      {
        content: 'test2',
        value: '2',
        title: 'test 2',
        allowed: true,
        size: 'compact',
        icon: 'create',
      },
    ];

    const TabsWithTheme = wrappedWithTheme(
      <View arrows={true} items={items} reverse={undefined}>
        Content 1
      </View>
    );
    const { container } = render(<TabsWithTheme />);

    const buttonLeft = container.querySelector("button[aria-label='Scroll left']");
    const buttonRight = container.querySelector("button[aria-label='Scroll right']");

    expect(buttonLeft).toBeNull();
    expect(buttonRight).toBeInTheDocument();

    expect(container.querySelector("div[data-epo*='tabs']")).toBeInTheDocument();
    screen.getByText('test 1', { selector: "button[data-baseweb='tab']:nth-child(1)" });
    screen.getByText('test 2', { selector: "button[data-baseweb='tab']:nth-child(2)" });
  });
});

describe('View file - mouse events on arrows', () => {
  const items = [
    {
      content: 'test',
      value: '0',
      title: 'test 1',
      allowed: true,
      size: 'compact',
      icon: 'create',
    },
    {
      content: 'test2',
      value: '1',
      title: 'test 2',
      allowed: true,
      size: 'compact',
      icon: 'create',
    },
  ];

  const TabsWithTheme = wrappedWithTheme(
    <View arrows={true} items={items}>
      Content 1
    </View>
  );

  xtest('mouse enter, mouse out and click on items', () => {
    const { container } = render(<TabsWithTheme />);

    const buttonLeft = container.querySelector("button[aria-label='Scroll left']");
    const buttonRight = container.querySelector("button[aria-label='Scroll right']");

    expect(buttonLeft).toBeNull();
    expect(buttonRight).toBeInTheDocument();

    if (buttonRight) {
      fireEvent.mouseEnter(buttonRight);
      fireEvent.mouseLeave(buttonRight);
      fireEvent.click(buttonRight);
    }

    if (buttonLeft) {
      fireEvent.mouseEnter(buttonLeft);
      fireEvent.mouseLeave(buttonLeft);
      fireEvent.click(buttonLeft);
    }

    expect(container.querySelector("div[data-epo*='tabs']")).toBeInTheDocument();
    screen.getByText('test 1', { selector: "button[data-baseweb='tab']:nth-child(1)" });
    screen.getByText('test 2', { selector: "button[data-baseweb='tab']:nth-child(2)" });
  });

  test('click on right arrow', () => {
    const { container } = render(<TabsWithTheme />);

    const buttonLeft = container.querySelector("button[aria-label='Scroll left']");
    const buttonRight = container.querySelector("button[aria-label='Scroll right']");

    expect(buttonLeft).toBeNull();
    expect(buttonRight).toBeInTheDocument();

    if (buttonRight) {
      fireEvent.click(buttonRight);
    }

    expect(container.querySelector("div[data-epo*='tabs']")).toBeInTheDocument();
    screen.getByText('test 1', { selector: "button[data-baseweb='tab']:nth-child(1)" });
    screen.getByText('test 2', { selector: "button[data-baseweb='tab']:nth-child(2)" });
  });

  test('mouseEnter on right arrow', () => {
    const { container } = render(<TabsWithTheme />);

    const buttonLeft = container.querySelector("button[aria-label='Scroll left']");
    const buttonRight = container.querySelector("button[aria-label='Scroll right']");

    expect(buttonLeft).toBeNull();
    expect(buttonRight).toBeInTheDocument();

    if (buttonRight) {
      fireEvent.mouseEnter(buttonRight);
    }

    expect(container.querySelector("div[data-epo*='tabs']")).toBeInTheDocument();
    screen.getByText('test 1', { selector: "button[data-baseweb='tab']:nth-child(1)" });
    screen.getByText('test 2', { selector: "button[data-baseweb='tab']:nth-child(2)" });
  });

  test('mouseLeave on right arrow', () => {
    const { container } = render(<TabsWithTheme />);

    const buttonLeft = container.querySelector("button[aria-label='Scroll left']");
    const buttonRight = container.querySelector("button[aria-label='Scroll right']");

    expect(buttonLeft).toBeNull();
    expect(buttonRight).toBeInTheDocument();

    if (buttonRight) {
      fireEvent.mouseLeave(buttonRight);
    }

    expect(container.querySelector("div[data-epo*='tabs']")).toBeInTheDocument();
    screen.getByText('test 1', { selector: "button[data-baseweb='tab']:nth-child(1)" });
    screen.getByText('test 2', { selector: "button[data-baseweb='tab']:nth-child(2)" });
  });

  test('click on left arrow', () => {
    const { container } = render(<TabsWithTheme />);

    const buttonLeft = container.querySelector("button[aria-label='Scroll left']");
    const buttonRight = container.querySelector("button[aria-label='Scroll right']");

    expect(buttonLeft).toBeNull();
    expect(buttonRight).toBeInTheDocument();

    if (buttonLeft) {
      fireEvent.click(buttonLeft);
    }

    expect(container.querySelector("div[data-epo*='tabs']")).toBeInTheDocument();
    screen.getByText('test 1', { selector: "button[data-baseweb='tab']:nth-child(1)" });
    screen.getByText('test 2', { selector: "button[data-baseweb='tab']:nth-child(2)" });
  });

  test('mouseEnter on left arrow', () => {
    const { container } = render(<TabsWithTheme />);

    const buttonLeft = container.querySelector("button[aria-label='Scroll left']");
    const buttonRight = container.querySelector("button[aria-label='Scroll right']");

    expect(buttonLeft).toBeNull();
    expect(buttonRight).toBeInTheDocument();

    if (buttonLeft) {
      fireEvent.mouseEnter(buttonLeft);
    }

    expect(container.querySelector("div[data-epo*='tabs']")).toBeInTheDocument();
    screen.getByText('test 1', { selector: "button[data-baseweb='tab']:nth-child(1)" });
    screen.getByText('test 2', { selector: "button[data-baseweb='tab']:nth-child(2)" });
  });

  test('mouseLeave on right arrow', () => {
    const { container } = render(<TabsWithTheme />);

    const buttonLeft = container.querySelector("button[aria-label='Scroll left']");
    const buttonRight = container.querySelector("button[aria-label='Scroll right']");

    expect(buttonLeft).toBeNull();
    expect(buttonRight).toBeInTheDocument();

    if (buttonLeft) {
      fireEvent.mouseLeave(buttonLeft);
    }

    expect(container.querySelector("div[data-epo*='tabs']")).toBeInTheDocument();
    screen.getByText('test 1', { selector: "button[data-baseweb='tab']:nth-child(1)" });
    screen.getByText('test 2', { selector: "button[data-baseweb='tab']:nth-child(2)" });
  });

  test('click on left arrow until max', () => {
    const { container } = render(<TabsWithTheme />);

    const buttonLeft = container.querySelector("button[aria-label='Scroll left']");
    const buttonRight = container.querySelector("button[aria-label='Scroll right']");

    expect(buttonLeft).toBeNull();
    expect(buttonRight).toBeInTheDocument();

    if (buttonLeft) {
      fireEvent.click(buttonLeft);
    }

    expect(container.querySelector("div[data-epo*='tabs']")).toBeInTheDocument();
    screen.getByText('test 1', { selector: "button[data-baseweb='tab']:nth-child(1)" });
    screen.getByText('test 2', { selector: "button[data-baseweb='tab']:nth-child(2)" });
  });

  test('click on left arrow until max after clicking right', () => {
    const { container } = render(<TabsWithTheme />);

    const buttonLeft = container.querySelector("button[aria-label='Scroll left']");
    const buttonRight = container.querySelector("button[aria-label='Scroll right']");

    expect(buttonLeft).toBeNull();
    expect(buttonRight).toBeInTheDocument();

    if (buttonLeft && buttonRight) {
      fireEvent.click(buttonRight);
      fireEvent.click(buttonLeft);
    }

    expect(container.querySelector("div[data-epo*='tabs']")).toBeInTheDocument();
    screen.getByText('test 1', { selector: "button[data-baseweb='tab']:nth-child(1)" });
    screen.getByText('test 2', { selector: "button[data-baseweb='tab']:nth-child(2)" });
  });

  test('click on right arrow until max', async () => {
    const { container } = render(<TabsWithTheme />);

    const buttonLeft = container.querySelector("button[aria-label='Scroll left']");
    const buttonRight = container.querySelector("button[aria-label='Scroll right']");

    expect(buttonLeft).toBeNull();
    expect(buttonRight).toBeInTheDocument();

    if (buttonRight) {
      fireEvent.click(buttonRight);
      expect(
        container.querySelector('button[data-baseweb="tab"]:nth-child(2)[aria-selected="true"]')
      ).toBeInTheDocument();
      fireEvent.click(buttonRight);
      fireEvent.click(buttonRight);
    }

    expect(container.querySelector("div[data-epo*='tabs']")).toBeInTheDocument();
    screen.getByText('test 1', { selector: "button[data-baseweb='tab']:nth-child(1)" });
    screen.getByText('test 2', { selector: "button[data-baseweb='tab']:nth-child(2)" });
  });
});

describe('View file - mouse events on arrows', () => {
  const TabsWithTheme = wrappedWithTheme(
    <View arrows={true}>
      <h1>item 1</h1>
      <h1>item 2</h1>
    </View>
  );

  test('click on left arrow until max', () => {
    const { container } = render(<TabsWithTheme />);

    const buttonLeft = container.querySelector("button[aria-label='Scroll left']");
    const buttonRight = container.querySelector("button[aria-label='Scroll right']");

    expect(buttonLeft).toBeNull();
    expect(buttonRight).toBeInTheDocument();

    if (buttonLeft) {
      fireEvent.click(buttonLeft);
    }

    expect(container.querySelector("div[data-epo*='tabs']")).toBeInTheDocument();
    screen.getByText('0', { selector: "button[data-baseweb='tab']:nth-child(1)" });
    screen.getByText('1', { selector: "button[data-baseweb='tab']:nth-child(2)" });
  });

  test('click on left arrow until max after clicking right', () => {
    const { container } = render(<TabsWithTheme />);

    const buttonLeft = container.querySelector("button[aria-label='Scroll left']");
    const buttonRight = container.querySelector("button[aria-label='Scroll right']");

    expect(buttonLeft).toBeNull();
    expect(buttonRight).toBeInTheDocument();

    if (buttonLeft && buttonRight) {
      fireEvent.click(buttonRight);
      fireEvent.click(buttonLeft);
    }

    expect(container.querySelector("div[data-epo*='tabs']")).toBeInTheDocument();
    screen.getByText('0', { selector: "button[data-baseweb='tab']:nth-child(1)" });
    screen.getByText('1', { selector: "button[data-baseweb='tab']:nth-child(2)" });
  });

  test('click on right arrow until max', () => {
    const { container } = render(<TabsWithTheme />);

    const buttonLeft = container.querySelector("button[aria-label='Scroll left']");
    const buttonRight = container.querySelector("button[aria-label='Scroll right']");

    expect(buttonLeft).toBeNull();
    expect(buttonRight).toBeInTheDocument();

    if (buttonRight) {
      fireEvent.click(buttonRight);
      fireEvent.click(buttonRight);
      fireEvent.click(buttonRight);
    }

    expect(container.querySelector("div[data-epo*='tabs']")).toBeInTheDocument();
    screen.getByText('0', { selector: "button[data-baseweb='tab']:nth-child(1)" });
    screen.getByText('1', { selector: "button[data-baseweb='tab']:nth-child(2)" });
  });
});

describe('View file - mouse events on arrows - 1 item only ', () => {
  const items = [
    {
      content: 'test',
      value: '0',
      title: 'test 1',
      allowed: true,
      size: 'compact',
      icon: 'create',
    },
    {
      content: 'test2',
      value: '1',
      title: 'test 2',
      allowed: true,
      size: 'compact',
      icon: 'create',
    },
  ];

  const TabsWithTheme = wrappedWithTheme(
    <View arrows={true} items={items}>
      Content 1
    </View>
  );

  test('click on right arrow until max', () => {
    const { container } = render(<TabsWithTheme />);

    const buttonLeft = container.querySelector("button[aria-label='Scroll left']");
    const buttonRight = container.querySelector("button[aria-label='Scroll right']");

    expect(buttonLeft).toBeNull();
    expect(buttonRight).toBeInTheDocument();

    if (buttonRight) {
      fireEvent.click(buttonRight);
    }

    expect(container.querySelector("div[data-epo*='tabs']")).toBeInTheDocument();
    screen.getByText('test 1', { selector: "button[data-baseweb='tab']:nth-child(1)" });
    screen.getByText('test 2', { selector: "button[data-baseweb='tab']:nth-child(2)" });
  });
});

describe('View file - with overrides ', () => {
  const items = [
    {
      content: 'test',
      value: '0',
      title: 'test 1',
      allowed: true,
      size: 'compact',
      icon: 'create',
    },
  ];

  const TabsWithTheme = wrappedWithTheme(
    <View
      arrows={true}
      items={items}
      overrides={{
        TabHighlight: {
          style: {
            ':after': {
              boxShadow: 'var(--epods--color-signal-success-icon) 0px 0px 6px -1px',
              backgroundColor: 'var(--epods--color-signal-success-border)',
              width: '10px',
              minWidth: 'none',
              maxHeight: 'none',
              height: '10px',
              borderRadius: '50%',
            },
          },
        },
        TabList: {
          style: {
            backgroundColor: 'var(--epods--color-signal-success-bg)',
          },
        },
      }}
    >
      Content 1
    </View>
  );

  test('Style with overrides for TabHighlight', () => {
    const { container } = render(<TabsWithTheme />);

    expect(container.querySelector("div[data-epo*='tabs']")).toBeInTheDocument();
    screen.getByText('test 1', { selector: "button[data-baseweb='tab']:nth-child(1)" });
  });
});
