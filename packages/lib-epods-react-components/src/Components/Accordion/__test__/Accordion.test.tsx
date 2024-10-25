import React from 'react';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { Accordion } from '../';
import { StatelessAccordion } from '../';
import { StatefulPanel } from '../../Panel';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

describe('Accordion component', () => {
  const mockOnExpand = jest.fn();

  const AccordionComponent = wrappedWithTheme(
    <div style={{ width: '400px', marginLeft: '40px' }}>
      <Accordion data-testid="accordion-test" onExpand={mockOnExpand} accordion={false}>
        <StatefulPanel accordionList title="Panel 1">
          Content 1
        </StatefulPanel>
        <StatefulPanel accordionList title="Panel 2">
          Content 2
        </StatefulPanel>
        <StatefulPanel accordionList title="Panel 3">
          Content 3
        </StatefulPanel>
      </Accordion>
    </div>
  );

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<AccordionComponent />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('should be rendered with closed panels', () => {
    render(<AccordionComponent />);

    expect(screen.getByText('Panel 1')).toBeInTheDocument();
    expect(screen.getByText('Panel 2')).toBeInTheDocument();
    expect(screen.getByText('Panel 3')).toBeInTheDocument();
    expect(screen.queryByText('Content 1')).not.toBeInTheDocument();
    expect(screen.queryByText('Content 2')).not.toBeInTheDocument();
    expect(screen.queryByText('Content 3')).not.toBeInTheDocument();
  });

  test('should change arrow icon right to arrow down when clicked/expanded', async () => {
    const { container } = render(<AccordionComponent />);
    const panels = container.querySelectorAll('div[tabindex="0"]');
    expect(panels[0].getElementsByClassName('icon-keyboard_arrow_right')[0]).toBeDefined();
    expect(panels[0]).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(screen.getByText('Panel 1'));

    expect(screen.getByText('Content 1')).toBeInTheDocument();
    expect(panels[0].getElementsByClassName('icon-keyboard_arrow_down')[0]).toBeDefined();
    expect(panels[0]).toHaveAttribute('aria-expanded', 'true');
    expect(panels[1]).not.toHaveAttribute('aria-expanded', 'true');
    expect(panels[2]).not.toHaveAttribute('aria-expanded', 'true');
    expect(mockOnExpand).toHaveBeenCalledTimes(1);
    mockOnExpand.mockClear(); //this deletes mock function data, so it doesn't interfere with other tests
  });

  test('should change arrow icon down to arrow right when clicked/collapsed', async () => {
    const { container } = render(<AccordionComponent />);
    const panels = container.querySelectorAll('div[tabindex="0"]');
    expect(panels[0].getElementsByClassName('icon-keyboard_arrow_right')[0]).toBeDefined();
    expect(panels[0]).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(screen.getByText('Panel 1')); //expand

    expect(screen.getByText('Content 1')).toBeInTheDocument();
    expect(panels[0].getElementsByClassName('icon-keyboard_arrow_down')[0]).toBeDefined();
    expect(panels[0]).toHaveAttribute('aria-expanded', 'true');
    expect(panels[1]).not.toHaveAttribute('aria-expanded', 'true');
    expect(panels[2]).not.toHaveAttribute('aria-expanded', 'true');

    fireEvent.click(screen.getByText('Panel 1')); //collapse

    expect(screen.getByText('Content 1')).toBeInTheDocument();
    expect(panels[0].getElementsByClassName('icon-keyboard_arrow_right')[0]).toBeDefined();
    expect(panels[0]).toHaveAttribute('aria-expanded', 'false');
    expect(panels[1]).not.toHaveAttribute('aria-expanded', 'true');
    expect(panels[2]).not.toHaveAttribute('aria-expanded', 'true');
    expect(mockOnExpand).toHaveBeenCalledTimes(2);
    mockOnExpand.mockClear();
  });
});

describe('StatelessAccordion Component', () => {
  test('renders without children', () => {
    render(
      <StatelessAccordion expanded={[1]}>
      </StatelessAccordion>
    );
    // screen.debug();
    const ulElement = screen.getByTestId('epo-accordion').firstChild as HTMLElement;
    expect(ulElement.children.length).toBe(0);
  });

  test('renders children correctly', () => {
    render(
      <StatelessAccordion expanded={[1]}>
        <div>Child 1</div>
        <div>Child 2</div>
      </StatelessAccordion>
    );
    expect(screen.getByText('Child 1')).toBeInTheDocument();
    expect(screen.getByText('Child 2')).toBeInTheDocument();
  });

  test('passes props correctly', () => {
    const mockOnClick = jest.fn();
    render(
      <StatelessAccordion onClick={mockOnClick} expanded={[0]}>
        <div>Click Me</div>
      </StatelessAccordion>
    );

    const clickableElement = screen.getByText('Click Me');
    expect(clickableElement).toBeInTheDocument();
    expect(mockOnClick).not.toHaveBeenCalled();
  });

  xtest('calls function when click on child', () => {
    const mockOnClick = jest.fn();
    render(
      <StatelessAccordion onClick={mockOnClick} expanded={[0]}>
        <div>Click Me</div>
      </StatelessAccordion>
    );

    const clickableElement = screen.getByText('Click Me');
    expect(clickableElement).toBeInTheDocument();
    fireEvent.click(clickableElement);
    expect(mockOnClick).toHaveBeenCalled();
  });

  test('renders correctly with custom props', () => {
    render(
      <StatelessAccordion wrapperClassName="accordion-class" expanded={[0]}>
        <div>Child</div>
      </StatelessAccordion>
    );
    expect(screen.getByTestId('epo-accordion')).toHaveClass('accordion-class');
  });
});