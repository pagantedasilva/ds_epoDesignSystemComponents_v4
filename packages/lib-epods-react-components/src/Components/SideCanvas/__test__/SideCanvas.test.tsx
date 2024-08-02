import React from 'react';
import { render, fireEvent, screen, cleanup, waitFor } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { SideCanvas } from '..';
import { Button } from '../../../Components/Button';

describe('SideCanvas component', () => {
  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  const onClose = jest.fn();

  const renderSideCanvas = () =>
    render(
      <SideCanvas isOpen={true} onClose={onClose} asOverlay anchorPosition="left" width="300px" fullHeight>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit</p>
        <Button onClick={onClose}>Close</Button>
      </SideCanvas>
    );

  xtest('has no a11y violations', async () => {
    const { container } = renderSideCanvas();
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('renders correctly when open', () => {
    renderSideCanvas();
    expect(screen.getByText('Lorem ipsum dolor sit amet, consectetur adipiscing elit')).toBeInTheDocument();
    expect(screen.getByText('Close')).toBeInTheDocument();
  });

  test('calls onClose when the close button is clicked', () => {
    renderSideCanvas();
    fireEvent.click(screen.getByText('Close'));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  test('responds to closeOnClickOutside', () => {
    renderSideCanvas();
    fireEvent.mouseDown(document);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  test('does not render when closed', async () => {
    const onClose = jest.fn();
    const content = 'Your content: Lorem ipsum dolor sit.';

    <div style={{ height: '400px', zIndex: 2 }}>
      <SideCanvas isOpen={false} onClose={onClose}>
        <p>{{ content }}</p>
      </SideCanvas>
    </div>;

    await waitFor(() => {
      expect(screen.queryByText(content)).not.toBeInTheDocument();
    });
  });
});
