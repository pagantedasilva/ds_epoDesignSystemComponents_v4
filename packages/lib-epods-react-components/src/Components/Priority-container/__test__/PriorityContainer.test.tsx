import React from 'react';
import { render, cleanup, fireEvent, screen, queryAllByTestId } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

import { PriorityContainer } from '../';
import ToggleDropdownButton from '../Components/ToggleDropdownButton';
import { ButtonGroup } from '../../Button-group';
import { Button, TButton } from '../../Button';
import { PriorityContainerView } from '../view';

describe('Priority Container Wtih Horizontal Elements component', () => {

const PriorityContainerWtihHorizontalElements = wrappedWithTheme(<PriorityContainer className='priority-container'
  minWidth="0"
  dropdown={({ dropdownItems }) => (
    <ToggleDropdownButton children={dropdownItems} />
  )} >
  <ButtonGroup mode="checkbox" theme="toggle" className="mx-s" data-testid='first-group'>
      <Button iconBefore="mode_edit">One</Button>
      <Button iconBefore="search">Two</Button>
      <Button iconBefore="chat">Three</Button>
  </ButtonGroup>

  <ButtonGroup mode="checkbox" selected={[1]} theme="toggle" className="mx-s" data-testid='second-group'>
      <Button iconBefore="mode_edit" aria-label="icon button"></Button>
      <Button iconBefore="search" aria-label="icon button"></Button>
      <Button iconBefore="chat" aria-label="icon button"></Button>
  </ButtonGroup>

  <ButtonGroup mode="radio" theme="tertiary" className="mx-s" data-testid='third-group'>
      <TButton iconBefore="hdr_on" tooltip={{ content: "HDR on", placement: "bottom" }}></TButton>
      <TButton iconBefore="hdr_off" tooltip={{ content: "HDR off", placement: "bottom" }}></TButton>
      <TButton iconBefore="mode_edit" tooltip={{ content: "Edit", placement: "bottom" }}></TButton>
  </ButtonGroup>
</PriorityContainer>);

window.ResizeObserver = jest.fn().mockImplementation(() => ({
  observe: jest.fn(),
  unobserve: jest.fn(),
  disconnect: jest.fn(),
}));

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	xtest('has no a11y errors', async () => {
		const { container } = render(<PriorityContainerWtihHorizontalElements />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('is rendered', () => {
		const { getByTestId } = render(<PriorityContainerWtihHorizontalElements />);
    expect(getByTestId('epo-priority-container-outer')).toBeInTheDocument();
    expect(screen.queryAllByTestId('epo-priority-container-child').length).toBe(3);
	});

  /* test('should collapse child items to dropdown element', () => {
    const { container } = render(<PriorityContainerWtihHorizontalElements/>);

    const outerDiv = document.getElementsByClassName('priority-container')[0] as HTMLDivElement;
		console.log(window.getComputedStyle(outerDiv)["width"]);

		outerDiv.style.width = '375px'; // resizing div
  }); */
});

describe.skip('PriorityContainerView', () => {
  const PriorityContainerWtihView = wrappedWithTheme(<PriorityContainerView className='priority-container'
    minWidth="0"
    dropdown={({ dropdownItems }) => (
      <ToggleDropdownButton children={dropdownItems} />
    )} >
      <ButtonGroup mode="checkbox" theme="toggle" className="mx-s" data-testid='first-group'>
      <Button iconBefore="mode_edit">One</Button>
      <Button iconBefore="search">Two</Button>
      <Button iconBefore="chat">Three</Button>
  </ButtonGroup>

  <ButtonGroup mode="checkbox" selected={[1]} theme="toggle" className="mx-s" data-testid='second-group'>
      <Button iconBefore="mode_edit" aria-label="icon button"></Button>
      <Button iconBefore="search" aria-label="icon button"></Button>
      <Button iconBefore="chat" aria-label="icon button"></Button>
  </ButtonGroup>

  <ButtonGroup mode="radio" theme="tertiary" className="mx-s" data-testid='third-group'>
      <TButton iconBefore="hdr_on" tooltip={{ content: "HDR on", placement: "bottom" }}></TButton>
      <TButton iconBefore="hdr_off" tooltip={{ content: "HDR off", placement: "bottom" }}></TButton>
      <TButton iconBefore="mode_edit" tooltip={{ content: "Edit", placement: "bottom" }}></TButton>
  </ButtonGroup>
    </PriorityContainerView>);

  const sm_width = 320;
  const md_width = 375;

  it('dispatches move action on isEnoughSpace function call', () => {
    const { container } = render(<PriorityContainerWtihView />);
    const navRef = screen.getByTestId('epo-priority-container-nav');
    const lastChild = navRef?.lastChild as HTMLElement;

    // Simulate a small (S) screen size
    fireEvent.resize(window, { target: { innerWidth: md_width } });
    
    expect(container.querySelector('i.icon-more_horiz')).toBeInTheDocument();

    // Assert that the last child has been moved to dropdownItems
    // expect(lastChild).not.toBeInTheDocument();
    const popover = container.querySelector('li[class*=dropdown]') as HTMLElement;
    expect(popover.contains(lastChild)).toBeTruthy();
  });
});