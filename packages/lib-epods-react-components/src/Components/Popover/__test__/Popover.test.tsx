import React from 'react';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { StatefulPopover, Popover } from '../';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Button } from '../../Button';
import { Input } from '../../Input';
import { UncontrolledPopover } from '../view';

describe('Popover component', () => {
  const DPComponentDefault = wrappedWithTheme(
    <StatefulPopover content="Popovers display short messages.">
      <Button theme="tertiary">Popover stateful example</Button>
    </StatefulPopover>
  );

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<DPComponentDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    render(<DPComponentDefault />);
    expect(screen.getByText('Popover stateful example')).toBeInTheDocument();
  });

  test('Displays the content message & is closed when onClose event is called', async () => {
    const DPComponent = wrappedWithTheme(
      <StatefulPopover
        placement="right"
        dismissOnEsc={true}
        dismissOnClickOutside={true}
        content={({ close }) => (
          <div>
            <p>Popover message</p>
            <Button theme="tertiary" onClick={close}>
              Close
            </Button>
          </div>
        )}
      >
        <Button theme="tertiary">Stateful popover example</Button>
      </StatefulPopover>
    );
    render(<DPComponent />);

    fireEvent.click(screen.getByText('Stateful popover example'));
    expect(screen.getByText('Popover message')).toBeInTheDocument();

    fireEvent.click(screen.getByText('Close'));
    expect(screen.queryByText('Close')).toBeNull();
  });
});

describe('Stateless component', () => {
  // Removed console.error from testing logs (Act warnings)
  beforeEach(() => {
    jest.spyOn(console, 'error').mockImplementation(() => {});
  });
  test('is rendered', () => {
    const onClick = jest.fn();

    const DPComponent = wrappedWithTheme(
      <Popover
        isOpen
        placement="right"
        content={
          <div className="m-s">
            <p>
              Press <kbd>tab</kbd> key
            </p>
            <Input aria-label="first input"></Input>
            <br />
            <Button theme="tertiary" onClick={onClick}>
              Close
            </Button>
          </div>
        }
      >
        <span role="button">Stateless popover stateful example</span>
      </Popover>
    );

    render(<DPComponent />);
    expect(screen.getByText('Stateless popover stateful example')).toBeInTheDocument();
    expect(screen.getByText('Close')).toBeInTheDocument();
  });
});

describe('Stateless component with anchorProps', () => {
  // Removed console.error from testing logs (Act warnings)
  beforeEach(() => {
    jest.spyOn(console, 'error').mockImplementation(() => {});
  });
  test('is rendered', () => {
    const onClick = jest.fn();

    const DPComponent = wrappedWithTheme(
      <Popover
        isOpen
        placement="right"
        anchorProps={{ 'data-testid': 'anchor-props-test' }}
        content={
          <div className="m-s">
            <p>
              Press <kbd>tab</kbd> key
            </p>
            <Input aria-label="first input"></Input>
            <br />
            <Button theme="tertiary" onClick={onClick}>
              Close
            </Button>
          </div>
        }
      >
        <span role="button">Stateless popover stateful example</span>
      </Popover>
    );
    render(<DPComponent />);

    expect(screen.getByText('Stateless popover stateful example')).toBeInTheDocument();
    expect(screen.getByText('Close')).toBeInTheDocument();
    expect(screen.getByTestId('anchor-props-test')).toBeInTheDocument();
  });
});

describe('Stateless component with various props (overrides, showArrow, etc.)', () => {
  // Removed console.error from testing logs (Act warnings)
  beforeEach(() => {
    jest.spyOn(console, 'error').mockImplementation(() => {});
  });
  test('is rendered', () => {
    const DPComponent = wrappedWithTheme(
      <Popover
        content={() => (
          <div className="m-s">
            <p>Close</p>
          </div>
        )}
        isOpen={false}
        showArrow={true}
        overrides={{
          Inner: {
            style: {
              backgroundColor: 'white',
              color: '#222',
            },
          },
          Arrow: {
            style: {
              backgroundColor: 'white',
            },
          },
        }}
        ref={undefined}
        className="testClass"
      >
        <h1>Test</h1>
      </Popover>
    );
    render(<DPComponent />);

    expect(screen.getByText('Test')).toBeInTheDocument();
  });
});

describe('StatefulPopover and UncontrolledPopover variants', () => {
  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('StatefulPopover with showArrow false', () => {
    const DPComponentDefault = wrappedWithTheme(
      <StatefulPopover content="Popovers display short messages." showArrow={false}>
        <Button theme="tertiary">Popover stateful example</Button>
      </StatefulPopover>
    );
    const { container } = render(<DPComponentDefault />);

    const button = container.querySelector('button');
    expect(button).toBeInTheDocument();

    if (button) {
      fireEvent.click(button);
    }

    // arrow is not displayed
    var items = container.querySelectorAll("div[data-baseweb='popover'] > *");
    expect(items).toHaveLength(1);
  });

  test('StatefulPopover with anchorProps', () => {
    const DPComponentDefault = wrappedWithTheme(
      <StatefulPopover content="Popovers display short messages." anchorProps={{ 'data-testid': 'anchor-props-test' }}>
        <Button theme="tertiary">Popover stateful example</Button>
      </StatefulPopover>
    );
    const { container } = render(<DPComponentDefault />);

    const button = container.querySelector('button');
    expect(button).toBeInTheDocument();

    if (button) {
      fireEvent.click(button);
    }

    expect(screen.getByTestId('anchor-props-test')).toBeInTheDocument();
  });

  test('UncontrolledPopover with content, showArrow and overrides as undefined', () => {
    const DPComponentDefault = wrappedWithTheme(
      <UncontrolledPopover content="Popovers display short messages." showArrow={undefined}>
        <div>Element</div>
      </UncontrolledPopover>
    );

    const { container } = render(<DPComponentDefault />);
    expect(container.querySelector('[aria-haspopup="true"][aria-expanded="false"]')).toBeInTheDocument();
  });

  test('UncontrolledPopover with content as undefined, showArrow as false and overrides as true', () => {
    const DPComponentDefault = wrappedWithTheme(
      <UncontrolledPopover content={undefined} showArrow={false} overrides={true}>
        <div>Element</div>
      </UncontrolledPopover>
    );

    const { container } = render(<DPComponentDefault />);
    expect(container.querySelector('[aria-haspopup="true"][aria-expanded="false"]')).toBeInTheDocument();
  });

  test('mouse enter and mouse leave events for UncontrolledPopover', () => {
    const DPComponentDefault = wrappedWithTheme(
      <UncontrolledPopover content="Test" placement="bottom" showArrow={true} triggerType="hover">
        <div className={`div`}>Hello world</div>
      </UncontrolledPopover>
    );

    const { container } = render(<DPComponentDefault />);

    const divWithPopUp = container.querySelector('div[aria-haspopup]');
    const popUp = container.querySelector("div[data-baseweb='popover']");

    expect(divWithPopUp).toBeInTheDocument();
    expect(popUp).not.toBeInTheDocument();

    if (divWithPopUp) {
      fireEvent.mouseEnter(divWithPopUp);
      fireEvent.mouseLeave(divWithPopUp);
    }

    expect(divWithPopUp).toBeInTheDocument();
    expect(popUp).not.toBeInTheDocument();
  });

  test('click event for UncontrolledPopover', () => {
    const DPComponentDefault = wrappedWithTheme(
      <UncontrolledPopover content="Test" placement="bottom" showArrow={true} triggerType="hover">
        <div className={`div`}>Hello world</div>
      </UncontrolledPopover>
    );

    const { container } = render(<DPComponentDefault />);

    const divWithPopUp = container.querySelector('div[aria-haspopup]');
    const popUp = container.querySelector("div[data-baseweb='popover']");

    expect(divWithPopUp).toBeInTheDocument();
    expect(popUp).not.toBeInTheDocument();

    if (divWithPopUp) {
      fireEvent.click(divWithPopUp);
      fireEvent.click(divWithPopUp);
      fireEvent.click(divWithPopUp);
    }

    expect(divWithPopUp).toBeInTheDocument();
    expect(popUp).not.toBeInTheDocument();
  });

  test('keyboard escape event for UncontrolledPopover', () => {
    const DPComponentDefault = wrappedWithTheme(
      <UncontrolledPopover content="Test" placement="bottom" showArrow={true} triggerType="hover">
        <div className={`div`}>Hello world</div>
      </UncontrolledPopover>
    );

    const { container } = render(<DPComponentDefault />);

    const divWithPopUp = container.querySelector('div[aria-haspopup]');
    const popUp = container.querySelector("div[data-baseweb='popover']");

    expect(divWithPopUp).toBeInTheDocument();
    expect(popUp).not.toBeInTheDocument();

    if (divWithPopUp) {
      fireEvent.mouseEnter(divWithPopUp);
      fireEvent.keyDown(divWithPopUp, {
        key: 'Escape',
        code: 'Escape',
        keyCode: 27,
        charCode: 27,
      });
    }

    expect(divWithPopUp).toBeInTheDocument();
    expect(popUp).not.toBeInTheDocument();
  });

  test('click outside event for UncontrolledPopover', async () => {
    const DPComponentDefault = wrappedWithTheme(
      <div className="base">
        <div className="outside">Outside</div>
        <UncontrolledPopover content="Test" placement="bottom" showArrow={true} triggerType="click">
          <div className={`div`}>Hello world</div>
        </UncontrolledPopover>
      </div>
    );

    const { container } = render(<DPComponentDefault />);

    const divOutside = container.querySelector('.outside');
    const divWithPopUp = container.querySelector('div[aria-haspopup]');

    expect(divOutside).toBeInTheDocument();
    expect(divWithPopUp).toBeInTheDocument();

    if (divWithPopUp && divOutside) {
      fireEvent.click(divWithPopUp);
      await new Promise((r) => setTimeout(r, 1500));
      expect(container.querySelector("div[aria-expanded='true']")).toBeInTheDocument();
      fireEvent.click(divOutside);
      await new Promise((r) => setTimeout(r, 1500));
      //expect(container.querySelector("div[aria-expanded='false']")).toBeInTheDocument();
    }
  });

  test('mouse enter and mouse leave events with on change for UncontrolledPopover', () => {
    const DPComponentDefault = wrappedWithTheme(
      <UncontrolledPopover
        content="Test"
        placement="bottom"
        showArrow={true}
        triggerType="hover"
        onChange={(a: boolean) => console.log(a)}
      >
        <div className={`div`}>Hello world</div>
      </UncontrolledPopover>
    );

    const { container } = render(<DPComponentDefault />);

    const divWithPopUp = container.querySelector('div[aria-haspopup]');
    const popUp = container.querySelector("div[data-baseweb='popover']");

    expect(divWithPopUp).toBeInTheDocument();

    if (divWithPopUp) {
      fireEvent.mouseEnter(divWithPopUp);
      fireEvent.mouseLeave(divWithPopUp);
    }
  });

  test('click events with on change for UncontrolledPopover', () => {
    const DPComponentDefault = wrappedWithTheme(
      <UncontrolledPopover
        content="Test"
        placement="bottom"
        showArrow={true}
        triggerType="hover"
        onChange={(a: boolean) => console.log(a)}
      >
        <div className={`div`}>Child Test</div>
      </UncontrolledPopover>
    );

    const { container } = render(<DPComponentDefault />);
    const divWithPopUp = container.querySelector('div[aria-haspopup]');
    const popUp = container.querySelector("div[data-baseweb='popover']");

    expect(divWithPopUp).toBeInTheDocument();

    if (divWithPopUp) {
      fireEvent.click(divWithPopUp);
      fireEvent.click(divWithPopUp);
      fireEvent.click(divWithPopUp);
    }
  });
});
