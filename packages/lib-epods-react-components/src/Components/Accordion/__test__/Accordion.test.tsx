import React from 'react';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { Accordion } from '../';
import { StatefulPanel } from '../../Panel';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

describe('Accordion component', () => {
  const onExpand = jest.fn();

  const AccordionComponent = wrappedWithTheme(
    <div style={{ width: '400px', marginLeft: '40px' }}>
      <Accordion data-testid="accordion-test" onExpand={onExpand} accordion={false}>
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
    expect(onExpand).toHaveBeenCalledTimes(1);
    onExpand.mockClear(); //this deletes mock function data, so it doesn't interfere with other tests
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
    expect(onExpand).toHaveBeenCalledTimes(2);
    onExpand.mockClear();
  });
});
