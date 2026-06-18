import { cleanup, fireEvent, getByText, render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import React from 'react';

import { Tabs } from '..';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { MIcon } from '../../Icon';
import { Tab } from '../../Tab';

import { customTabOverrides } from '../overrides';
import { View } from '../view';
import { SIZE, TYPE } from '../../Select/types';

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

  // eslint-disable-next-line jest/no-disabled-tests
  test.skip('while the user navigates through tabs and checks active tab', () => {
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

describe('Tabs component', () => {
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
        <View orientation="vertical" initTab={1} activateOnFocus={true} size="compact">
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

  // eslint-disable-next-line jest/no-disabled-tests
  test.skip('mouse enter, mouse out and click on items', () => {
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

  test('click on right arrow: mouseLeave on right arrow', () => {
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
      // eslint-disable-next-line jest/no-conditional-expect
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

// eslint-disable-next-line jest/no-identical-title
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

describe('View file - mouse events on arrows - 1 item only', () => {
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

describe('View file - with overrides', () => {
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

describe('Tabs __internal props', () => {
  const items = [
    { value: '1', title: 'test 1', content: 'Content 1', allowed: true, size: 'compact' },
    { value: '2', title: 'test 2', content: 'Content 2', allowed: true, size: 'compact' },
    { value: '3', title: 'test 3', content: 'Content 3', allowed: true, size: 'compact' },
    { value: '4', title: 'test 4', content: 'Content 4', allowed: true, size: 'compact' },
    { value: '5', title: 'test 5', content: 'Content 5', allowed: true, size: 'compact' },
    { value: '6', title: 'test 6', content: 'Content 6', allowed: true, size: 'compact' },
    { value: '7', title: 'test 7', content: 'Content 7', allowed: true, size: 'compact' },
    { value: '8', title: 'test 8', content: 'Content 8', allowed: true, size: 'compact' },
    { value: '9', title: 'test 9', content: 'Content 9', allowed: true, size: 'compact' },
    { value: '10', title: 'test 10', content: 'Content 10', allowed: true, size: 'compact' },
    { value: '11', title: 'test 11', content: 'Content 11', allowed: true, size: 'compact' },
    { value: '12', title: 'test 12', content: 'Content 12', allowed: true, size: 'compact' },
    { value: '13', title: 'test 13', content: 'Content 13', allowed: true, size: 'compact' },
  ];

  afterEach(cleanup);

  describe('tabsWrapperProps', () => {
    test('forwards props to the wrapper div', () => {
      const onClick = jest.fn();
      const TabsWithTheme = wrappedWithTheme(
        <Tabs
          __internal={{
            tabsWrapperProps: {
              'data-testid': 'epo-tabs-wrapper',
              'data-custom': 'wrapper',
              className: 'my-wrapper',
              onClick,
            } as React.HTMLAttributes<HTMLDivElement>,
          }}
        >
          <Tab title="First">Content 1</Tab>
          <Tab title="Second">Content 2</Tab>
        </Tabs>
      );

      const { getByTestId } = render(<TabsWithTheme />);
      const wrapper = getByTestId('epo-tabs-wrapper');

      // The wrapper div is the one carrying the `data-epo` marker
      expect(wrapper).toHaveAttribute('data-epo', expect.stringContaining('epo-tabs'));
      expect(wrapper).toHaveAttribute('data-custom', 'wrapper');
      expect(wrapper.className).toContain('my-wrapper');

      fireEvent.click(wrapper);
      expect(onClick).toHaveBeenCalledTimes(1);
    });

    test('forwards a ref to the wrapper div', () => {
      const ref = React.createRef<HTMLDivElement>();
      const TabsWithTheme = wrappedWithTheme(
        <Tabs __internal={{ tabsWrapperProps: { ref } }}>
          <Tab title="First">Content 1</Tab>
          <Tab title="Second">Content 2</Tab>
        </Tabs>
      );

      render(<TabsWithTheme />);
      expect(ref.current).not.toBeNull();
      expect(ref.current?.getAttribute('data-epo')).toMatch(/epo-tabs/);
    });
  });

  describe('arrowsOverrides', () => {
    test('renders a ReactNode override for the right arrow instead of the default arrow', () => {
      const TabsWithTheme = wrappedWithTheme(
        <View
          arrows
          items={items}
          __internal={{
            arrowsOverrides: {
              right: <button data-testid="custom-right-arrow">Right</button>,
            },
          }}
        />
      );

      const { container, getByTestId } = render(<TabsWithTheme />);

      expect(getByTestId('custom-right-arrow')).toBeInTheDocument();
      // default right arrow icon should not be rendered when overridden
      expect(container.querySelector('.icon-navigate_next')).toBeNull();
    });

    test('renders a ReactNode override for the left arrow instead of the default arrow', () => {
      const TabsWithTheme = wrappedWithTheme(
        <View
          arrows
          initTab={12}
          items={items}
          __internal={{
            arrowsOverrides: {
              left: <button data-testid="custom-left-arrow">Left</button>,
            },
          }}
        />
      );

      const { container, getByTestId } = render(<TabsWithTheme />);

      expect(getByTestId('custom-left-arrow')).toBeInTheDocument();
      expect(container.querySelector('.icon-navigate_before')).toBeNull();
    });

    test('calls the right arrow override function with arrow props including activeKey', () => {
      const rightOverride = jest.fn((_props: React.HTMLAttributes<HTMLElement> & { activeKey?: React.Key }) => (
        <button data-testid="custom-right-arrow">Right</button>
      ));
      const TabsWithTheme = wrappedWithTheme(
        <View arrows items={items} __internal={{ arrowsOverrides: { right: rightOverride } }} />
      );

      const { getByTestId } = render(<TabsWithTheme />);

      expect(getByTestId('custom-right-arrow')).toBeInTheDocument();
      expect(rightOverride).toHaveBeenCalled();

      const passedProps = rightOverride.mock.calls[0][0];
      expect(passedProps).toEqual(
        expect.objectContaining({
          'aria-label': 'Scroll right',
          tabIndex: 0,
          onClick: expect.any(Function),
          onMouseEnter: expect.any(Function),
          onMouseLeave: expect.any(Function),
          activeKey: expect.anything(),
        })
      );
    });

    test('calls the left arrow override function with arrow props including activeKey', () => {
      const leftOverride = jest.fn((_props: React.HTMLAttributes<HTMLElement> & { activeKey?: React.Key }) => (
        <button data-testid="custom-left-arrow">Left</button>
      ));
      const TabsWithTheme = wrappedWithTheme(
        <View arrows initTab={12} items={items} __internal={{ arrowsOverrides: { left: leftOverride } }} />
      );

      const { getByTestId } = render(<TabsWithTheme />);

      expect(getByTestId('custom-left-arrow')).toBeInTheDocument();
      expect(leftOverride).toHaveBeenCalled();

      const passedProps = leftOverride.mock.calls[0][0];
      expect(passedProps).toEqual(
        expect.objectContaining({
          'aria-label': 'Scroll left',
          tabIndex: 0,
          onClick: expect.any(Function),
          onMouseEnter: expect.any(Function),
          onMouseLeave: expect.any(Function),
          activeKey: expect.anything(),
        })
      );
    });

    test('right arrow override onClick advances the active tab', () => {
      const TabsWithTheme = wrappedWithTheme(
        <View
          arrows
          initTab={0}
          items={items}
          __internal={{
            arrowsOverrides: {
              right: (props) => (
                <button data-testid="custom-right-arrow" onClick={props.onClick as React.MouseEventHandler}>
                  Right
                </button>
              ),
            },
          }}
        />
      );

      const { getByTestId, container } = render(<TabsWithTheme />);

      const firstTab = container.querySelector("button[data-baseweb='tab']:nth-child(1)");
      expect(firstTab).toHaveAttribute('aria-selected', 'true');

      fireEvent.click(getByTestId('custom-right-arrow'));

      const secondTab = container.querySelector("button[data-baseweb='tab']:nth-child(2)");
      expect(secondTab).toHaveAttribute('aria-selected', 'true');
    });

    test('left arrow override onClick moves the active tab back', () => {
      const TabsWithTheme = wrappedWithTheme(
        <View
          arrows
          initTab={2}
          items={items}
          __internal={{
            arrowsOverrides: {
              left: (props) => (
                <button data-testid="custom-left-arrow" onClick={props.onClick as React.MouseEventHandler}>
                  Left
                </button>
              ),
            },
          }}
        />
      );

      const { getByTestId, container } = render(<TabsWithTheme />);

      const thirdTab = container.querySelector("button[data-baseweb='tab']:nth-child(3)");
      expect(thirdTab).toHaveAttribute('aria-selected', 'true');

      fireEvent.click(getByTestId('custom-left-arrow'));

      const secondTab = container.querySelector("button[data-baseweb='tab']:nth-child(2)");
      expect(secondTab).toHaveAttribute('aria-selected', 'true');
    });

    test('does not render arrow overrides when orientation is vertical', () => {
      const TabsWithTheme = wrappedWithTheme(
        <View
          arrows
          orientation="vertical"
          items={items}
          __internal={{
            arrowsOverrides: {
              right: <button data-testid="custom-right-arrow">Right</button>,
              left: <button data-testid="custom-left-arrow">Left</button>,
            },
          }}
        />
      );

      const { queryByTestId } = render(<TabsWithTheme />);

      expect(queryByTestId('custom-right-arrow')).toBeNull();
      expect(queryByTestId('custom-left-arrow')).toBeNull();
    });
  });
});
