import React from 'react';
import { render, cleanup, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

import { PriorityContainer } from '../';
import ToggleDropdownButton from '../Components/ToggleDropdownButton';
import { ButtonGroup } from '../../Button-group';
import { Button, TButton } from '../../Button';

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

});
