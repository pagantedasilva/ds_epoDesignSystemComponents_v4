import React from 'react';
import { render, cleanup, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

import { PriorityContainer } from '../';
import ToggleDropdownButton from '../Components/ToggleDropdownButton';
import { ButtonGroup } from '../../Button-group';
import { Button, TButton } from '../../Button';

describe('Priority Container with Horizontal Elements component', () => {
  // Removed console.error from testing logs (DOM element warning `hideLabel`)
  beforeEach(() => {
    jest.spyOn(console, 'error').mockImplementation(() => {});
  });
  const PriorityContainerWithHorizontalElements = wrappedWithTheme(
    <div className="resizable">
      <PriorityContainer
        containerClassName="priority-container"
        minWidth="0"
        dropdown={({ dropdownItems }) => <ToggleDropdownButton children={dropdownItems} data-testid="toggle-button" />}
      >
        <ButtonGroup mode="checkbox" theme="toggle" className="mx-s" data-testid="first-group">
          <Button iconBefore="mode_edit">One</Button>
          <Button iconBefore="search">Two</Button>
          <Button iconBefore="chat">Three</Button>
        </ButtonGroup>

        <ButtonGroup mode="checkbox" selected={[1]} theme="toggle" className="mx-s" data-testid="second-group">
          <Button iconBefore="mode_edit" aria-label="icon button"></Button>
          <Button iconBefore="search" aria-label="icon button"></Button>
          <Button iconBefore="chat" aria-label="icon button"></Button>
        </ButtonGroup>

        <ButtonGroup mode="radio" theme="tertiary" className="mx-s" data-testid="third-group">
          <TButton iconBefore="hdr_on" tooltip={{ content: 'HDR on', placement: 'bottom' }}></TButton>
          <TButton iconBefore="hdr_off" tooltip={{ content: 'HDR off', placement: 'bottom' }}></TButton>
          <TButton iconBefore="mode_edit" tooltip={{ content: 'Edit', placement: 'bottom' }}></TButton>
        </ButtonGroup>
      </PriorityContainer>
    </div>
  );

  /* window.ResizeObserver = jest.fn().mockImplementation(() => ({
		observe: jest.fn(),
		unobserve: jest.fn(),
		disconnect: jest.fn(),
	})); */

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  xtest('has no a11y errors', async () => {
    const { container } = render(<PriorityContainerWithHorizontalElements />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    const { getByTestId } = render(<PriorityContainerWithHorizontalElements />);
    expect(getByTestId('epo-priority-container-outer')).toBeInTheDocument();
    expect(screen.queryAllByTestId('epo-priority-container-child').length).toBe(3);
  });

  test.skip('should show toggle button when display is smaller', () => {
    const { container } = render(<PriorityContainerWithHorizontalElements />);
    expect(screen.getAllByTestId(/priority/).length).toBeGreaterThan(0);
    console.log(container.outerHTML);

    const prioriCont = container.querySelector('.resizable') as HTMLElement;
    prioriCont.style.width = '320px'; // resizing div
    console.log(container.outerHTML);

    // await waitFor(() => expect(window.getComputedStyle(prioriCont)["width"]).toBe(prioriCont.style.width));
  });
});

describe('Priority Container with Custom Items', () => {
  // Removed console.error from testing logs (DOM element warning `hideLabel`)
  beforeEach(() => {
    jest.spyOn(console, 'error').mockImplementation(() => {});
  });
  window.ResizeObserver = jest.fn().mockImplementation(() => ({
    observe: jest.fn(),
    unobserve: jest.fn(),
    disconnect: jest.fn(),
  }));

  const PriorityContainerCustom = (props: any) => {
    return (
      <div className="resizable" style={{ width: `${props.width}px` }}>
        <div style={{ height: '45px', display: 'flex', alignItems: 'center' }}>
          <PriorityContainer
            isOpen
            data-testid="epo-priority"
            minWidth="0"
            dropdown={({ dropdownItems }) => (
              <ToggleDropdownButton
                data-testid="toogle-button"
                children={dropdownItems}
                size={props.size ? props.size : 'default'}
                theme={props.theme ? props.theme : 'tertiary'}
                popoverPlacement={props.placement ? props.placement : 'bottom'}
                itemProps={{ orientation: 'vertical', hideLabel: false }}
              />
            )}
            containerClassName="flex-grow-1"
            parentStyle={{ columnGap: 'var(--epods--space-inset-s)' }}
          >
            <ButtonGroup mode="checkbox" theme="toggle" hideLabel data-testid="1st-group">
              <Button iconBefore="mode_edit" className="justify-content-start text-regular">
                Edit
              </Button>
              <Button iconBefore="search" className="justify-content-start text-regular">
                Search
              </Button>
              <Button iconBefore="chat" className="justify-content-start text-regular">
                Open chat window
              </Button>
            </ButtonGroup>

            <ButtonGroup mode="checkbox" selected={[1]} theme="toggle" hideLabel data-testid="2nd-group">
              <Button iconBefore="mode_edit" aria-label="icon button" className="justify-content-start text-regular">
                Edit
              </Button>
              <Button iconBefore="search" aria-label="icon button" className="justify-content-start text-regular">
                Search
              </Button>
              <Button iconBefore="chat" aria-label="icon button" className="justify-content-start text-regular">
                Open chat window
              </Button>
            </ButtonGroup>

            <ButtonGroup mode="radio" theme="tertiary" hideLabel data-testid="3rd-group">
              <TButton
                iconBefore="hdr_on"
                tooltip={{ content: 'HDR on', placement: 'bottom' }}
                className="justify-content-start text-regular"
              >
                HDR on
              </TButton>
              <TButton
                iconBefore="hdr_off"
                tooltip={{ content: 'HDR off', placement: 'bottom' }}
                className="justify-content-start text-regular"
              >
                HDR off
              </TButton>
              <TButton
                iconBefore="mode_edit"
                tooltip={{ content: 'Edit', placement: 'bottom' }}
                className="justify-content-start text-regular"
              >
                Edit configuration
              </TButton>
            </ButtonGroup>
          </PriorityContainer>
          <ButtonGroup
            mode="checkbox"
            selected={[1]}
            theme="toggle"
            hideLabel
            className="ml-auto"
            data-testid="epo-bttgroup"
          >
            <Button iconBefore="mode_edit" aria-label="icon button" className="justify-content-start">
              Edit
            </Button>
            <Button iconBefore="search" aria-label="icon button" className="justify-content-start">
              Search
            </Button>
            <Button iconBefore="chat" aria-label="icon button" className="justify-content-start">
              Open chat window
            </Button>
          </ButtonGroup>
        </div>
      </div>
    );
  };

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  // QA can't trigger toggle button
  test.skip('should show toggle button when display is smaller', () => {
    const { container } = render(<PriorityContainerCustom />);
    expect(screen.getAllByTestId(/priority/).length).toBeGreaterThan(0);
    console.log(container.outerHTML);

    const prioriCont = container.querySelector('.resizable') as HTMLElement;
    prioriCont.style.width = '320px'; // resizing div
    console.log(container.outerHTML);
    // await waitFor(() => expect(window.getComputedStyle(prioriCont)["width"]).toBe(prioriCont.style.width));
  });

  test('should render with primary theme and size large', () => {
    const CustomPC = wrappedWithTheme(<PriorityContainerCustom theme="primary" size="large" />);
    render(<CustomPC />);
    expect(screen.getAllByTestId(/priority/).length).toBeGreaterThan(0);
  });
  //size & themes w/ navigation-prioritycontainer-theme-customise-item-properties-when-collapsed--customise-item-properties-when-collapsed
});

describe('ToggleDropdownButton component', () => {
  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('is rendered with default props', async () => {
    const ToggleDropdownButtonWithTheme = wrappedWithTheme(<ToggleDropdownButton children={null} />);
    const { container } = render(<ToggleDropdownButtonWithTheme />);
    expect(container).toBeInTheDocument();
  });

  test('is rendered with object Props', async () => {
    const ToggleDropdownButtonWithTheme = wrappedWithTheme(
      <ToggleDropdownButton
        data-testid="toggle-button"
        className="test"
        children={[<h1>Test</h1>]}
        size={'default'}
        theme={'primary'}
        popoverPlacement={'bottom'}
        ignoreBoundary={true}
        itemProps={{ orientation: 'vertical', hideLabel: false }}
      />
    );
    const { container } = render(<ToggleDropdownButtonWithTheme />);
    expect(container).toBeInTheDocument();
  });

  test('is rendered with array itemProps', async () => {
    const ToggleDropdownButtonWithTheme = wrappedWithTheme(
      <ToggleDropdownButton
        data-testid="toggle-button"
        className="test"
        children={[<h1>Test</h1>]}
        size={'default'}
        theme={'primary'}
        popoverPlacement={'bottom'}
        ignoreBoundary={true}
        itemProps={[{ orientation: 'vertical', hideLabel: false }]}
      />
    );
    const { container } = render(<ToggleDropdownButtonWithTheme />);
    expect(container).toBeInTheDocument();
  });
});
