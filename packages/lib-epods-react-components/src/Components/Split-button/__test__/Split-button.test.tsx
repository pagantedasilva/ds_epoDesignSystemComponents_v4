import React from 'react';
import {
  render,
  screen,
  cleanup,
  getByLabelText,
  fireEvent,
  waitForElementToBeRemoved,
  waitFor,
} from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { SplitButton } from '..';

const items = [
  { id: '001-id', label: 'Send', icon: 'send' },
  { id: '002-id', label: 'Preview', icon: false },
  { id: '003-id', label: 'Save', icon: false },
];

const emptyItems = [{}];

describe('Basic component', () => {
  const DPComponentDefault = wrappedWithTheme(<SplitButton className="split-base" items={items} />);

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<DPComponentDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('split button is rendered but not dropdown list', () => {
    const { container } = render(<DPComponentDefault />);
    expect(container.querySelector('.split-base')).toBeInTheDocument();
    expect(container.querySelector('ul')).not.toBeInTheDocument();
    expect(container.querySelector('button[aria-label="Optional actions"]')).toBeInTheDocument();
    expect(container.querySelector('div[aria-label="button-group"] > button')).toBeInTheDocument();
    screen.getByText('Send', { selector: 'button' });
  });

  test('click in action button and dropdown list is not rendered', () => {
    const { container } = render(<DPComponentDefault />);
    const button = container.querySelector('button[data-key="0"]');
    if (button) {
      fireEvent.click(button);
    }
    expect(container.querySelector('ul')).not.toBeInTheDocument();
    expect(container.querySelector('div[aria-label="button-group"] > button')).toBeInTheDocument();
    expect(container.querySelector('button[aria-label="Optional actions"]')).toBeInTheDocument();
    screen.getByText('Send', { selector: 'button' });
  });

  test('click in optional actions button and dropdown list is rendered', () => {
    const { container } = render(<DPComponentDefault />);
    const button = container.querySelector('button[aria-label="Optional actions"]');
    if (button) {
      fireEvent.click(button);
    }
    expect(container.querySelector('ul')).toBeInTheDocument();
    expect(container.querySelector('button[aria-label="Optional actions"]')).toBeInTheDocument();
    expect(container.querySelector('div[aria-label="button-group"] > button')).toBeInTheDocument();
    screen.getByText('Send', { selector: 'div[data-epo="dropdown-button-item-list"]' });
    screen.getByText('Preview', { selector: 'div[data-epo="dropdown-button-item-list"]' });
    screen.getByText('Save', { selector: 'div[data-epo="dropdown-button-item-list"]' });

    var items = document.querySelectorAll('div[data-epo="dropdown-button-item-list"]');
    expect(items).toHaveLength(3);
  });

  test('click in first optional action button from list and dropdown list is not rendered', () => {
    const { container } = render(<DPComponentDefault />);
    const button = container.querySelector('button[aria-label="Optional actions"]');
    if (button) {
      fireEvent.click(button);
    }

    const sendButton = container.querySelector('li:nth-child(1)');
    expect(sendButton).toBeInTheDocument();
    if (sendButton) {
      fireEvent.click(sendButton);
    }

    expect(container.querySelector('ul')).not.toBeInTheDocument();
    expect(container.querySelector('div[aria-label="button-group"] > button')).toBeInTheDocument();
    expect(container.querySelector('button[aria-label="Optional actions"]')).toBeInTheDocument();
    screen.getByText('Send', { selector: 'button' });
  });

  test('click in second optional action button from list and dropdown list is not rendered', () => {
    const { container } = render(<DPComponentDefault />);
    const button = container.querySelector('button[aria-label="Optional actions"]');
    if (button) {
      fireEvent.click(button);
    }

    const sendButton = container.querySelector('li:nth-child(2)');
    expect(sendButton).toBeInTheDocument();
    if (sendButton) {
      fireEvent.click(sendButton);
    }

    expect(container.querySelector('ul')).not.toBeInTheDocument();
    expect(container.querySelector('div[aria-label="button-group"] > button')).toBeInTheDocument();
    expect(container.querySelector('button[aria-label="Optional actions"]')).toBeInTheDocument();
    screen.getByText('Send', { selector: 'button' });
  });

  test('click in third optional action button from list and dropdown list is not rendered', () => {
    const { container } = render(<DPComponentDefault />);
    const button = container.querySelector('button[aria-label="Optional actions"]');
    if (button) {
      fireEvent.click(button);
    }

    const sendButton = container.querySelector('li:nth-child(3)');
    expect(sendButton).toBeInTheDocument();
    if (sendButton) {
      fireEvent.click(sendButton);
    }

    expect(container.querySelector('ul')).not.toBeInTheDocument();
    expect(container.querySelector('div[aria-label="button-group"] > button')).toBeInTheDocument();
    expect(container.querySelector('button[aria-label="Optional actions"]')).toBeInTheDocument();
    screen.getByText('Send', { selector: 'button' });
  });

  test('click in optional actions button while dropdown list is visible and dropdown list is not rendered', () => {
    const { container } = render(<DPComponentDefault />);
    const button = container.querySelector('button[aria-label="Optional actions"]');
    if (button) {
      fireEvent.click(button);
      fireEvent.click(button);
    }
    expect(container.querySelector('ul')).not.toBeInTheDocument();
    expect(container.querySelector('div[aria-label="button-group"] > button')).toBeInTheDocument();
    expect(container.querySelector('button[aria-label="Optional actions"]')).toBeInTheDocument();
    screen.getByText('Send', { selector: 'button' });
  });
});

describe('Basic component with no Items', () => {
  const DPComponentDefault = wrappedWithTheme(<SplitButton className="split-labeled" items={[]} />);

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('is rendered', () => {
    const { container } = render(<DPComponentDefault />);
    expect(container.querySelector('.split-labeled')).toBeInTheDocument();
  });

  test('has no action button label', () => {
    const { container } = render(<DPComponentDefault />);
    expect(container.querySelector('.split-labeled')).toBeInTheDocument();
    expect(container.querySelector('ul')).not.toBeInTheDocument();
    expect(container.querySelector('button[aria-label="Optional actions"]')).toBeInTheDocument();
    expect(container.querySelector('div[aria-label="button-group"] > button')).toBeInTheDocument();
    screen.getByText('', { selector: "div[aria-label='button-group'] > button" });
  });

  test('has no results when optional actions button is selected', () => {
    const { container } = render(<DPComponentDefault />);
    const button = container.querySelector('button[aria-label="Optional actions"]');
    if (button) {
      fireEvent.click(button);
    }
    expect(container.querySelector('ul')).toBeInTheDocument();
    expect(container.querySelector('button[aria-label="Optional actions"]')).toBeInTheDocument();
    expect(container.querySelector('div[aria-label="button-group"] > button')).toBeInTheDocument();
    screen.getByText('No results', { selector: 'ul > li' });

    var items = document.querySelectorAll('div[data-epo="dropdown-button-item-list"]');
    expect(items).toHaveLength(0);
  });
});

describe('Themed component - Undefined', () => {
  const DPComponentDefault = wrappedWithTheme(<SplitButton className="split-base" items={items} />);

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<DPComponentDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    const { container } = render(<DPComponentDefault />);
    expect(container.querySelector('div[theme="primary"]')).toBeInTheDocument();
    expect(container.querySelector('button[data-key="0"][theme="primary"]')).toBeInTheDocument();
    expect(container.querySelector('button[data-key="1"][theme="primary"]')).toBeInTheDocument();
  });
});

describe('Themed component - Primary', () => {
  const DPComponentDefault = wrappedWithTheme(<SplitButton theme="primary" className="split-base" items={items} />);

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<DPComponentDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    const { container } = render(<DPComponentDefault />);
    expect(container.querySelector('div[theme="primary"]')).toBeInTheDocument();
    expect(container.querySelector('button[data-key="0"][theme="primary"]')).toBeInTheDocument();
    expect(container.querySelector('button[data-key="1"][theme="primary"]')).toBeInTheDocument();
  });
});

describe('Themed component - Secondary', () => {
  const DPComponentDefault = wrappedWithTheme(<SplitButton theme="secondary" className="split-base" items={items} />);

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<DPComponentDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    const { container } = render(<DPComponentDefault />);
    expect(container.querySelector('div[theme="secondary"]')).toBeInTheDocument();
    expect(container.querySelector('button[data-key="0"][theme="secondary"]')).toBeInTheDocument();
    expect(container.querySelector('button[data-key="1"][theme="secondary"]')).toBeInTheDocument();
  });
});

describe('Themed component - Tertiary', () => {
  const DPComponentDefault = wrappedWithTheme(<SplitButton theme="tertiary" className="split-base" items={items} />);

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<DPComponentDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    const { container } = render(<DPComponentDefault />);
    expect(container.querySelector('div[theme="tertiary"]')).toBeInTheDocument();
    expect(container.querySelector('button[data-key="0"][theme="tertiary"]')).toBeInTheDocument();
    expect(container.querySelector('button[data-key="1"][theme="tertiary"]')).toBeInTheDocument();
  });
});

describe('Themed component - Toggle', () => {
  const DPComponentDefault = wrappedWithTheme(<SplitButton theme="toggle" className="split-base" items={items} />);

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<DPComponentDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    const { container } = render(<DPComponentDefault />);
    expect(container.querySelector('div[theme="toggle"]')).toBeInTheDocument();
    expect(container.querySelector('button[data-key="0"][theme="toggle"]')).toBeInTheDocument();
    expect(container.querySelector('button[data-key="1"][theme="toggle"]')).toBeInTheDocument();
  });
});

describe('Themed component - Tertiary Phantom', () => {
  const DPComponentDefault = wrappedWithTheme(
    <SplitButton theme="tertiary-phantom" className="split-base" items={items} />
  );

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<DPComponentDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    const { container } = render(<DPComponentDefault />);
    expect(container.querySelector('div[theme="tertiary-phantom"]')).toBeInTheDocument();
    expect(container.querySelector('button[data-key="0"][theme="tertiary-phantom"]')).toBeInTheDocument();
    expect(container.querySelector('button[data-key="1"][theme="tertiary-phantom"]')).toBeInTheDocument();
  });
});

describe('Themed component - Toggle phantom', () => {
  const DPComponentDefault = wrappedWithTheme(
    <SplitButton theme="toggle-phantom" className="split-base" items={items} />
  );

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<DPComponentDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    const { container } = render(<DPComponentDefault />);
    expect(container.querySelector('div[theme="toggle-phantom"]')).toBeInTheDocument();
    expect(container.querySelector('button[data-key="0"][theme="toggle-phantom"]')).toBeInTheDocument();
    expect(container.querySelector('button[data-key="1"][theme="toggle-phantom"]')).toBeInTheDocument();
  });
});

describe('Sized component - Undefined', () => {
  const DPComponentDefault = wrappedWithTheme(<SplitButton className="split-base" items={items} />);

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<DPComponentDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    const { container } = render(<DPComponentDefault />);
    expect(container.querySelector('div[aria-label="button-group"]')).toBeInTheDocument();
    expect(container.querySelector('button[data-key="0"][data-size="default"]')).toBeInTheDocument();
    expect(container.querySelector('button[data-key="1"][data-size="default"]')).toBeInTheDocument();
  });
});

describe('Sized component - Default', () => {
  const DPComponentDefault = wrappedWithTheme(<SplitButton size="default" className="split-base" items={items} />);

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<DPComponentDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    const { container } = render(<DPComponentDefault />);
    expect(container.querySelector('div[aria-label="button-group"][data-size="default"]')).toBeInTheDocument();
    expect(container.querySelector('button[data-key="0"][data-size="default"]')).toBeInTheDocument();
    expect(container.querySelector('button[data-key="1"][data-size="default"]')).toBeInTheDocument();
  });
});

describe('Sized component - Large', () => {
  const DPComponentDefault = wrappedWithTheme(<SplitButton size="large" className="split-base" items={items} />);

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<DPComponentDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    const { container } = render(<DPComponentDefault />);
    expect(container.querySelector('div[aria-label="button-group"][data-size="large"]')).toBeInTheDocument();
    expect(container.querySelector('button[data-key="0"][data-size="large"]')).toBeInTheDocument();
    expect(container.querySelector('button[data-key="1"][data-size="large"]')).toBeInTheDocument();
  });
});

describe('Sized component - Compact', () => {
  const DPComponentDefault = wrappedWithTheme(<SplitButton size="compact" className="split-base" items={items} />);

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<DPComponentDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    const { container } = render(<DPComponentDefault />);
    expect(container.querySelector('div[aria-label="button-group"][data-size="compact"]')).toBeInTheDocument();
    expect(container.querySelector('button[data-key="0"][data-size="compact"]')).toBeInTheDocument();
    expect(container.querySelector('button[data-key="1"][data-size="compact"]')).toBeInTheDocument();
  });
});

describe('Sized component - Mini', () => {
  const DPComponentDefault = wrappedWithTheme(<SplitButton size="mini" className="split-base" items={items} />);

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<DPComponentDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    const { container } = render(<DPComponentDefault />);
    expect(container.querySelector('div[aria-label="button-group"][data-size="mini"]')).toBeInTheDocument();
    expect(container.querySelector('button[data-key="0"][data-size="mini"]')).toBeInTheDocument();
    expect(container.querySelector('button[data-key="1"][data-size="mini"]')).toBeInTheDocument();
  });
});

describe('HideSelected component - Undefined', () => {
  const DPComponentDefault = wrappedWithTheme(
    <SplitButton className="split-base" items={items} hideSelected={undefined} />
  );

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('is rendered and selected option is not hidden', () => {
    const { container } = render(<DPComponentDefault />);
    expect(container.querySelector('[data-hideselected="false"]')).toBeInTheDocument();

    // click to open drop down menu

    const button = container.querySelector('button[aria-label="Optional actions"]');
    if (button) {
      fireEvent.click(button);
    }

    // send is displayed as action button, send, preview and save are displayed as drop down options

    screen.getByText('Send', { selector: 'button' });
    screen.getByText('Send', { selector: 'div[data-epo="dropdown-button-item-list"]' });
    screen.getByText('Preview', { selector: 'div[data-epo="dropdown-button-item-list"]' });
    screen.getByText('Save', { selector: 'div[data-epo="dropdown-button-item-list"]' });
    var items = document.querySelectorAll('div[data-epo="dropdown-button-item-list"]');
    expect(items).toHaveLength(3);

    // click in save drop down option

    const saveButton = container.querySelector('li:nth-child(2)');
    expect(saveButton).toBeInTheDocument();
    if (saveButton) {
      fireEvent.click(saveButton);
    }

    expect(container.querySelector('ul')).not.toBeInTheDocument();

    const buttonOpt = container.querySelector('button[aria-label="Optional actions"]');
    if (buttonOpt) {
      fireEvent.click(buttonOpt);
    }

    // same drop down options: send is displayed as action button, send, preview and save are displayed as drop down options

    screen.getByText('Send', { selector: 'button' });
    screen.getByText('Send', { selector: 'div[data-epo="dropdown-button-item-list"]' });
    screen.getByText('Preview', { selector: 'div[data-epo="dropdown-button-item-list"]' });
    screen.getByText('Save', { selector: 'div[data-epo="dropdown-button-item-list"]' });

    items = document.querySelectorAll('div[data-epo="dropdown-button-item-list"]');
    expect(items).toHaveLength(3);
  });
});

describe('HideSelected component - True', () => {
  const DPComponentDefault = wrappedWithTheme(<SplitButton hideSelected={true} className="split-base" items={items} />);

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('is rendered and selected option is hidden', () => {
    const { container } = render(<DPComponentDefault />);
    expect(container.querySelector('[data-hideselected="true"]')).toBeInTheDocument();

    // click to open drop down menu

    const button = container.querySelector('button[aria-label="Optional actions"]');
    if (button) {
      fireEvent.click(button);
    }

    // send is displayed as action button, preview and save are displayed as drop down options

    screen.getByText('Send', { selector: 'button' });
    screen.getByText('Preview', { selector: 'div[data-epo="dropdown-button-item-list"]' });
    screen.getByText('Save', { selector: 'div[data-epo="dropdown-button-item-list"]' });

    var items = document.querySelectorAll('div[data-epo="dropdown-button-item-list"]');
    expect(items).toHaveLength(2);

    // click in save drop down option

    const saveButton = container.querySelector('li:nth-child(2)');
    expect(saveButton).toBeInTheDocument();
    if (saveButton) {
      fireEvent.click(saveButton);
    }

    expect(container.querySelector('ul')).not.toBeInTheDocument();

    const buttonOpt = container.querySelector('button[aria-label="Optional actions"]');
    if (buttonOpt) {
      fireEvent.click(buttonOpt);
    }

    // same drop down options: send is displayed as action button, preview and save are displayed as drop down options (action button is not updated because labelfromOptions is not true)

    screen.getByText('Send', { selector: 'button' });
    screen.getByText('Preview', { selector: 'div[data-epo="dropdown-button-item-list"]' });
    screen.getByText('Save', { selector: 'div[data-epo="dropdown-button-item-list"]' });

    items = document.querySelectorAll('div[data-epo="dropdown-button-item-list"]');
    expect(items).toHaveLength(2);
  });
});

describe('HideSelected component - False', () => {
  const DPComponentDefault = wrappedWithTheme(
    <SplitButton hideSelected={false} className="split-base" items={items} />
  );

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('is rendered and selected option is not hidden', () => {
    const { container } = render(<DPComponentDefault />);
    expect(container.querySelector('[data-hideselected="false"]')).toBeInTheDocument();

    // click to open drop down menu

    const button = container.querySelector('button[aria-label="Optional actions"]');
    if (button) {
      fireEvent.click(button);
    }

    // send is displayed as action button, send, preview and save are displayed as drop down options

    screen.getByText('Send', { selector: 'button' });
    screen.getByText('Send', { selector: 'div[data-epo="dropdown-button-item-list"]' });
    screen.getByText('Preview', { selector: 'div[data-epo="dropdown-button-item-list"]' });
    screen.getByText('Save', { selector: 'div[data-epo="dropdown-button-item-list"]' });
    var items = document.querySelectorAll('div[data-epo="dropdown-button-item-list"]');
    expect(items).toHaveLength(3);

    // click in save drop down option

    const saveButton = container.querySelector('li:nth-child(2)');
    expect(saveButton).toBeInTheDocument();
    if (saveButton) {
      fireEvent.click(saveButton);
    }

    expect(container.querySelector('ul')).not.toBeInTheDocument();

    const buttonOpt = container.querySelector('button[aria-label="Optional actions"]');
    if (buttonOpt) {
      fireEvent.click(buttonOpt);
    }

    // same drop down options: send is displayed as action button, send, preview and save are displayed as drop down options

    screen.getByText('Send', { selector: 'button' });
    screen.getByText('Send', { selector: 'div[data-epo="dropdown-button-item-list"]' });
    screen.getByText('Preview', { selector: 'div[data-epo="dropdown-button-item-list"]' });
    screen.getByText('Save', { selector: 'div[data-epo="dropdown-button-item-list"]' });

    items = document.querySelectorAll('div[data-epo="dropdown-button-item-list"]');
    expect(items).toHaveLength(3);
  });
});

describe('HideSelected and labelfromoptions as true component', () => {
  const DPComponentDefault = wrappedWithTheme(
    <SplitButton hideSelected={true} labelFromOptions={true} className="split-base" items={items} />
  );

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('is rendered and selected option is hidden', () => {
    const { container } = render(<DPComponentDefault />);
    expect(container.querySelector('[data-hideselected="true"]')).toBeInTheDocument();
    expect(container.querySelector('[data-labelfromoptions="true"]')).toBeInTheDocument();

    // click to open drop down menu

    const button = container.querySelector('button[aria-label="Optional actions"]');
    if (button) {
      fireEvent.click(button);
    }

    // send is displayed as action button, preview and save are displayed as drop down options

    screen.getByText('Send', { selector: 'button' });
    screen.getByText('Preview', { selector: 'div[data-epo="dropdown-button-item-list"]' });
    screen.getByText('Save', { selector: 'div[data-epo="dropdown-button-item-list"]' });

    var items = document.querySelectorAll('div[data-epo="dropdown-button-item-list"]');
    expect(items).toHaveLength(2);

    // click in save drop down option

    const saveButton = container.querySelector('li:nth-child(2)');
    expect(saveButton).toBeInTheDocument();
    if (saveButton) {
      fireEvent.click(saveButton);
    }

    expect(container.querySelector('ul')).not.toBeInTheDocument();

    const buttonOpt = container.querySelector('button[aria-label="Optional actions"]');
    if (buttonOpt) {
      fireEvent.click(buttonOpt);
    }

    // save is displayed as action button, send and preview are displayed as drop down options

    screen.getByText('Save', { selector: 'button' });
    screen.getByText('Send', { selector: 'div[data-epo="dropdown-button-item-list"]' });
    screen.getByText('Preview', { selector: 'div[data-epo="dropdown-button-item-list"]' });

    items = document.querySelectorAll('div[data-epo="dropdown-button-item-list"]');
    expect(items).toHaveLength(2);
  });
});

describe('HideSelected but no labelfromoptions component', () => {
  const DPComponentDefault = wrappedWithTheme(
    <SplitButton hideSelected={true} labelFromOptions={false} className="split-base" items={items} />
  );

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('is rendered and selected option is hidden', () => {
    const { container } = render(<DPComponentDefault />);
    expect(container.querySelector('[data-hideselected="true"]')).toBeInTheDocument();
    expect(container.querySelector('[data-labelfromoptions="false"]')).toBeInTheDocument();

    // click to open drop down menu

    const button = container.querySelector('button[aria-label="Optional actions"]');
    if (button) {
      fireEvent.click(button);
    }

    // send is displayed as action button, preview and save are displayed as drop down options

    screen.getByText('Send', { selector: 'button' });
    screen.getByText('Preview', { selector: 'div[data-epo="dropdown-button-item-list"]' });
    screen.getByText('Save', { selector: 'div[data-epo="dropdown-button-item-list"]' });

    var items = document.querySelectorAll('div[data-epo="dropdown-button-item-list"]');
    expect(items).toHaveLength(2);

    // click in save drop down option

    const saveButton = container.querySelector('li:nth-child(2)');
    expect(saveButton).toBeInTheDocument();
    if (saveButton) {
      fireEvent.click(saveButton);
    }

    expect(container.querySelector('ul')).not.toBeInTheDocument();

    const buttonOpt = container.querySelector('button[aria-label="Optional actions"]');
    if (buttonOpt) {
      fireEvent.click(buttonOpt);
    }

    // same drop down options: send is displayed as action button, preview and save are displayed as drop down options (action button is not updated because labelfromOptions is not true)

    screen.getByText('Send', { selector: 'button' });
    screen.getByText('Preview', { selector: 'div[data-epo="dropdown-button-item-list"]' });
    screen.getByText('Save', { selector: 'div[data-epo="dropdown-button-item-list"]' });

    items = document.querySelectorAll('div[data-epo="dropdown-button-item-list"]');
    expect(items).toHaveLength(2);
  });
});

describe('ToogleActionButton component - Undefined', () => {
  const DPComponentDefault = wrappedWithTheme(<SplitButton items={items} toogleActionButton={undefined} />);

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<DPComponentDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered and active status is not updated with click', () => {
    const { container } = render(<DPComponentDefault />);
    expect(container.querySelector('[data-toogleactionbutton="false"]')).toBeInTheDocument();
    const actionBtn = container.querySelector('button[data-key="0"]');

    expect(actionBtn).toBeInTheDocument();
    expect(actionBtn).toHaveAttribute('data-active', 'false');
    if (actionBtn) {
      fireEvent.click(actionBtn);
    }
    expect(actionBtn).toHaveAttribute('data-active', 'false');

    if (actionBtn) {
      fireEvent.click(actionBtn);
    }
    expect(actionBtn).toHaveAttribute('data-active', 'false');
  });
});

describe('ToogleActionButton component - True', () => {
  const DPComponentDefault = wrappedWithTheme(<SplitButton toogleActionButton={true} items={items} />);

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  xtest('has no a11y errors', async () => {
    const { container } = render(<DPComponentDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered and active status is updated with click', () => {
    const { container } = render(<DPComponentDefault />);
    expect(container.querySelector('[data-toogleactionbutton="true"]')).toBeInTheDocument();
    const actionBtn = container.querySelector('button[data-key="0"]');

    expect(actionBtn).toBeInTheDocument();
    expect(actionBtn).toHaveAttribute('data-active', 'false');
    if (actionBtn) {
      fireEvent.click(actionBtn);
    }
    expect(actionBtn).toHaveAttribute('data-active', 'true');

    if (actionBtn) {
      fireEvent.click(actionBtn);
    }
    expect(actionBtn).toHaveAttribute('data-active', 'false');
  });
});

describe('ToogleActionButton component - False', () => {
  const DPComponentDefault = wrappedWithTheme(<SplitButton toogleActionButton={false} items={items} />);

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  xtest('has no a11y errors', async () => {
    const { container } = render(<DPComponentDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered and active status is not updated with click', () => {
    const { container } = render(<DPComponentDefault />);
    expect(container.querySelector('[data-toogleactionbutton="false"]')).toBeInTheDocument();
    const actionBtn = container.querySelector('button[data-key="0"]');

    expect(actionBtn).toBeInTheDocument();
    expect(actionBtn).toHaveAttribute('data-active', 'false');
    if (actionBtn) {
      fireEvent.click(actionBtn);
    }
    expect(actionBtn).toHaveAttribute('data-active', 'false');

    if (actionBtn) {
      fireEvent.click(actionBtn);
    }
    expect(actionBtn).toHaveAttribute('data-active', 'false');
  });
});

describe('LabelFromOptions component - Undefined', () => {
  const DPComponentDefault = wrappedWithTheme(
    <SplitButton className="split-base" items={items} labelFromOptions={undefined} />
  );

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  xtest('has no a11y errors', async () => {
    const { container } = render(<DPComponentDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered with label', async () => {
    const { container } = render(<DPComponentDefault />);
    expect(container.querySelector('[data-labelfromoptions="false"]')).toBeInTheDocument();
    expect(screen.getByText('Send')).toBeInTheDocument();
  });

  test('Clicking list element', () => {
    const { container } = render(<DPComponentDefault />);
    const button = container.querySelector('button[aria-label="Optional actions"]');
    if (button) {
      fireEvent.click(button);
    }

    const sendButton = container.querySelector('li:nth-child(2)');
    if (sendButton) {
      fireEvent.click(sendButton);
    }

    screen.getByText('Send', { selector: 'button' });
  });
});

describe('LabelFromOptions component - False', () => {
  const DPComponentDefault = wrappedWithTheme(
    <SplitButton labelFromOptions={false} className="split-base" items={items} />
  );

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  xtest('has no a11y errors', async () => {
    const { container } = render(<DPComponentDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered with label', async () => {
    const { container } = render(<DPComponentDefault />);
    expect(container.querySelector('[data-labelfromoptions="false"]')).toBeInTheDocument();
    expect(screen.getByText('Send')).toBeInTheDocument();
  });

  test('Clicking list element', () => {
    const { container } = render(<DPComponentDefault />);
    const button = container.querySelector('button[aria-label="Optional actions"]');
    if (button) {
      fireEvent.click(button);
    }

    const sendButton = container.querySelector('li:nth-child(2)');
    if (sendButton) {
      fireEvent.click(sendButton);
    }

    screen.getByText('Send', { selector: 'button' });
  });
});

describe('LabelFromOptions component - True', () => {
  const DPComponentDefault = wrappedWithTheme(
    <SplitButton labelFromOptions={true} className="split-base" items={items} />
  );

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  xtest('has no a11y errors', async () => {
    const { container } = render(<DPComponentDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered with label', async () => {
    const { container } = render(<DPComponentDefault />);
    expect(container.querySelector('[data-labelfromoptions="true"]')).toBeInTheDocument();
    expect(screen.getByText('Send')).toBeInTheDocument();
  });

  test('Clicking list element', () => {
    const { container } = render(<DPComponentDefault />);
    const button = container.querySelector('button[aria-label="Optional actions"]');
    if (button) {
      fireEvent.click(button);
    }

    const sendButton = container.querySelector('li:nth-child(2)');
    if (sendButton) {
      fireEvent.click(sendButton);
    }

    screen.getByText('Preview', { selector: 'button' });
  });
});

describe('disabled component - Undefined', () => {
  const DPComponentDefault = wrappedWithTheme(
    <SplitButton className="split-disabled" items={items} disabled={undefined} />
  );

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  xtest('has no a11y errors', async () => {
    const { container } = render(<DPComponentDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    const { container } = render(<DPComponentDefault />);
    expect(container.querySelector('.split-disabled')).toBeInTheDocument();
    expect(container.querySelector('div[aria-label="button-group"][data-disabled="false"]')).toBeInTheDocument();
  });
});

describe('disabled component - False', () => {
  const DPComponentDefault = wrappedWithTheme(
    <SplitButton className="split-disabled" disabled={false} items={items} />
  );

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  xtest('has no a11y errors', async () => {
    const { container } = render(<DPComponentDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    const { container } = render(<DPComponentDefault />);
    expect(container.querySelector('.split-disabled')).toBeInTheDocument();
    expect(container.querySelector('div[aria-label="button-group"][data-disabled="false"]')).toBeInTheDocument();
  });
});

describe('disabled component - True', () => {
  const DPComponentDefault = wrappedWithTheme(<SplitButton className="split-disabled" disabled={true} items={items} />);

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  xtest('has no a11y errors', async () => {
    const { container } = render(<DPComponentDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    const { container } = render(<DPComponentDefault />);
    expect(container.querySelector('.split-disabled')).toBeInTheDocument();
    expect(container.querySelector('div[aria-label="button-group"][data-disabled="true"]')).toBeInTheDocument();
  });

  xtest('click in optional actions button but dropdown list is not rendered', () => {
    const { container } = render(<DPComponentDefault />);
    const button = container.querySelector('button[aria-label="Optional actions"]');
    if (button) {
      fireEvent.click(button);
    }
    expect(container.querySelector('ul')).not.toBeInTheDocument();
  });
});

describe('labeledby component - undefined with items', () => {
  const DPComponentDefault = wrappedWithTheme(
    <SplitButton className="split-labeled" label="choose" icon="mode_edit" items={items} />
  );

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('is rendered', () => {
    const { container } = render(<DPComponentDefault />);
    expect(container.querySelector('.split-labeled')).toBeInTheDocument();
    screen.getByText('choose', { selector: 'button' });
  });
});

describe('labeledby component - icon with items', () => {
  const DPComponentDefault = wrappedWithTheme(
    <SplitButton className="split-labeled" label="choose" icon="mode_edit" labeledBy="icon" items={items} />
  );

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('is rendered', () => {
    const { container } = render(<DPComponentDefault />);
    expect(container.querySelector('.split-labeled')).toBeInTheDocument();
    expect(container.querySelector('.icon-mode_edit')).toBeInTheDocument();
    expect(container.querySelector('div[data-labeledby="icon"]')).toBeInTheDocument();
  });
});

describe('labeledby component - label with items', () => {
  const DPComponentDefault = wrappedWithTheme(
    <SplitButton className="split-labeled" label="choose" icon="mode_edit" labeledBy="label" items={items} />
  );

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('is rendered', () => {
    const { container } = render(<DPComponentDefault />);
    expect(container.querySelector('.split-labeled')).toBeInTheDocument();
    expect(container.querySelector('div[data-labeledby="label"]')).toBeInTheDocument();
    screen.getByText('choose', { selector: 'button' });
  });
});

describe('labeledby component - icon-label with items', () => {
  const DPComponentDefault = wrappedWithTheme(
    <SplitButton className="split-labeled" label="choose" icon="mode_edit" labeledBy="icon-label" items={items} />
  );

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('is rendered', () => {
    const { container } = render(<DPComponentDefault />);
    expect(container.querySelector('.split-labeled')).toBeInTheDocument();
    expect(container.querySelector('.icon-mode_edit')).toBeInTheDocument();
    expect(container.querySelector('div[data-labeledby="icon-label"]')).toBeInTheDocument();
    screen.getByText('choose', { selector: 'button' });
  });
});

describe('labeledby component  - undefined Labeledby with empty items', () => {
  const DPComponentDefault = wrappedWithTheme(
    <SplitButton className="split-labeled" label="choose" icon="mode_edit" items={emptyItems} />
  );

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('is rendered', () => {
    const { container } = render(<DPComponentDefault />);
    expect(container.querySelector('.split-labeled')).toBeInTheDocument();
    screen.getByText('choose', { selector: 'button' });
  });
});

describe('labeledby component - icon with empty items', () => {
  const DPComponentDefault = wrappedWithTheme(
    <SplitButton className="split-labeled" label="choose" icon="mode_edit" labeledBy="icon" items={emptyItems} />
  );

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('is rendered', () => {
    const { container } = render(<DPComponentDefault />);
    expect(container.querySelector('.split-labeled')).toBeInTheDocument();
    expect(container.querySelector('.icon-mode_edit')).toBeInTheDocument();
    expect(container.querySelector('div[data-labeledby="icon"]')).toBeInTheDocument();
  });
});

describe('labeledby component - label with empty items', () => {
  const DPComponentDefault = wrappedWithTheme(
    <SplitButton className="split-labeled" label="choose" icon="mode_edit" labeledBy="label" items={emptyItems} />
  );

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('is rendered', () => {
    const { container } = render(<DPComponentDefault />);
    expect(container.querySelector('.split-labeled')).toBeInTheDocument();
    expect(container.querySelector('div[data-labeledby="label"]')).toBeInTheDocument();
    screen.getByText('choose', { selector: 'button' });
  });
});

describe('labeledby component  - icon-label with empty items', () => {
  const DPComponentDefault = wrappedWithTheme(
    <SplitButton className="split-labeled" label="choose" icon="mode_edit" labeledBy="icon-label" items={emptyItems} />
  );

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('is rendered', () => {
    const { container } = render(<DPComponentDefault />);
    expect(container.querySelector('.split-labeled')).toBeInTheDocument();
    expect(container.querySelector('.icon-mode_edit')).toBeInTheDocument();
    expect(container.querySelector('div[data-labeledby="icon-label"]')).toBeInTheDocument();
    screen.getByText('choose', { selector: 'button' });
  });
});
