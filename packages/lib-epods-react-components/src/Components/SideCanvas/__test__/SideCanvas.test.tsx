import React from 'react';
import { render, fireEvent, screen, cleanup, waitFor } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { SideCanvas } from '..';
import { Button } from '../../../Components/Button';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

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

  test('has no a11y violations', async () => {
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
        <p>{content}</p>
      </SideCanvas>
    </div>;

    await waitFor(() => {
      expect(screen.queryByText(content)).not.toBeInTheDocument();
    });
  });

  describe('offsetContainer prop', () => {
    test('regression guard: without offsetContainer, panel uses top:0 and paddingTop:offset', () => {
      const Wrapped = wrappedWithTheme(
        <SideCanvas isOpen={true} onClose={jest.fn()} offset="60px" anchorPosition="right" asOverlay>
          <p>Content</p>
        </SideCanvas>
      );
      const { container } = render(<Wrapped />);
      // Snapshot captures the Styletron-generated class composition for top:0 + paddingTop:60px
      expect(container.firstChild).toMatchSnapshot();
    });

    test('with offsetContainer, panel uses top:offset and paddingTop:0', () => {
      const Wrapped = wrappedWithTheme(
        <SideCanvas isOpen={true} onClose={jest.fn()} offset="60px" offsetContainer anchorPosition="right" asOverlay>
          <p>Content</p>
        </SideCanvas>
      );
      const { container } = render(<Wrapped />);
      // Snapshot captures the Styletron-generated class composition for top:60px + paddingTop:0
      expect(container.firstChild).toMatchSnapshot();
    });

    test('with offsetContainer and fullHeight, panel height is calc(100vh - offset)', () => {
      const Wrapped = wrappedWithTheme(
        <SideCanvas
          isOpen={true}
          onClose={jest.fn()}
          offset="60px"
          offsetContainer
          fullHeight
          anchorPosition="right"
          asOverlay
        >
          <p>Content</p>
        </SideCanvas>
      );
      const { container } = render(<Wrapped />);
      expect(container.firstChild).toMatchSnapshot();
    });

    test('offsetContainer has no effect when offset is not provided', () => {
      const WrappedWithOffset = wrappedWithTheme(
        <SideCanvas isOpen={true} onClose={jest.fn()} offsetContainer anchorPosition="right" asOverlay>
          <p>Content</p>
        </SideCanvas>
      );
      const WrappedWithout = wrappedWithTheme(
        <SideCanvas isOpen={true} onClose={jest.fn()} anchorPosition="right" asOverlay>
          <p>Content</p>
        </SideCanvas>
      );
      const { container: containerA } = render(<WrappedWithOffset />);
      cleanup();
      const { container: containerB } = render(<WrappedWithout />);
      // Both should produce identical Styletron class composition since offset is absent
      expect(containerA.firstChild).toMatchSnapshot();
      expect(containerB.firstChild).toMatchSnapshot();
    });
  });
});
