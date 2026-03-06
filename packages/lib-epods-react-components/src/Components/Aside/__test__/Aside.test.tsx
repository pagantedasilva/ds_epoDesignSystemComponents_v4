import React from 'react';
import { render, screen, cleanup, waitFor, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { toHaveNoViolations } from 'jest-axe';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Aside } from '..';
import { Button } from '../../Button';

describe('Aside component with no children', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  afterEach(cleanup);

  expect.extend(toHaveNoViolations);

  const AsideWithNoItems = wrappedWithTheme(<Aside data-testid="aside-test" defaultIsExpanded={false}></Aside>);

  test('should throw an error when no children are passed', () => {
    expect(function () {
      render(<AsideWithNoItems />);
    }).toThrow(Error);
  });
});

describe('Aside component with prop variations', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  afterEach(cleanup);

  expect.extend(toHaveNoViolations);

  const setIsOpen = jest.fn();

  const AsideWithNoCloseButton = wrappedWithTheme(
    <>
      <Button
        theme={'toggle'}
        onClick={() => {
          setIsOpen();
        }}
      >
        Show
      </Button>
      <div className={'d-flex bg-canvas overflow-hidden'} style={{ height: '600px' }}>
        <div>
          <Aside
            data-testid="aside-test"
            defaultIsExpanded={false}
            pinMode={{ default: false }}
            containerSizes={[500, 800, 1200]}
            defaultSizeIndex={-1}
          >
            <p>Aside content</p>
          </Aside>
        </div>
        <div>
          <div className={`p-m m-m bg border border-light rounded`}>
            <p>Lorem ipsum dolor sit amet.</p>
          </div>
        </div>
      </div>
    </>
  );

  test('should render with no close button', () => {
    render(<AsideWithNoCloseButton />);
    expect(screen.getByText('S', { selector: 'button' })).toBeInTheDocument();
    expect(screen.getByText('M', { selector: 'button' })).toBeInTheDocument();
    expect(screen.getByText('L', { selector: 'button' })).toBeInTheDocument();
    expect(screen.getByTestId('aside-test').getElementsByClassName('icon-close')).toHaveLength(0);
    expect(screen.getByTestId('aside-test').getElementsByClassName('icon-close')).toHaveLength(0);
  });

  const AsideWithNoSMLButtons = wrappedWithTheme(
    <>
      <Button
        theme={'toggle'}
        onClick={() => {
          setIsOpen();
        }}
      >
        Show
      </Button>
      <div className={'d-flex bg-canvas overflow-hidden'} style={{ height: '600px' }}>
        <div>
          <Aside data-testid="aside-test" defaultIsExpanded={false} pinMode={{ default: false }} defaultSizeIndex={-1}>
            <p>Aside content</p>
          </Aside>
        </div>
        <div>
          <div className={`p-m m-m bg border border-light rounded`}>
            <p>Lorem ipsum dolor sit amet.</p>
          </div>
        </div>
      </div>
    </>
  );

  test('should render with no SML buttons', () => {
    render(<AsideWithNoSMLButtons />);
    expect(screen.queryByText('S', { selector: 'button' })).not.toBeInTheDocument();
    expect(screen.queryByText('M', { selector: 'button' })).not.toBeInTheDocument();
    expect(screen.queryByText('L', { selector: 'button' })).not.toBeInTheDocument();
  });
});

describe('Aside component functionality with default settings', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  const setIsOpen = jest.fn();
  const closeAside = jest.fn();
  const changeSize = jest.fn();
  const pinMode = jest.fn();

  const AsideWithThemeDefault = wrappedWithTheme(
    <>
      <Button
        theme={'toggle'}
        onClick={() => {
          setIsOpen();
        }}
        data-testid="showTOC"
      >
        Show TOC
      </Button>
      <div className={'d-flex bg-canvas overflow-hidden'} style={{ height: '600px' }}>
        <div>
          <Aside
            data-testid="aside-test"
            defaultIsExpanded
            onClose={() => closeAside()}
            pinMode={{ default: false }}
            containerSizes={[500, 800, 1200]}
            closeable
            onSizeChanged={() => changeSize()}
            onPinModeChanged={() => pinMode()}
            defaultSizeIndex={-1}
          >
            <p>
              This is a test! On this section there can be a variety of content, such as text, tables, images, videos,
              or whatever you can think and dream of.
            </p>
          </Aside>
        </div>
        <div>
          <div className={`p-m m-m bg border border-light rounded`}>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
              dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex
              ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu
              fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt
              mollit anim id est laborum.
            </p>
          </div>
        </div>
      </div>
    </>
  );

  afterEach(cleanup);

  expect.extend(toHaveNoViolations);

  test('should render with default settings', () => {
    render(<AsideWithThemeDefault />);

    const showTocButon = screen.getByTestId('showTOC');
    expect(showTocButon).toBeInTheDocument();

    expect(screen.getByText('S', { selector: 'button' })).toBeInTheDocument();
    expect(screen.getByText('M', { selector: 'button' })).toBeInTheDocument();
    expect(screen.getByText('L', { selector: 'button' })).toBeInTheDocument();
    expect(screen.getByText('This is a test', { exact: false })).toBeInTheDocument(); // exact:false is to ignore case and is like a 'contains'
    expect(screen.getByTestId('aside-test').getElementsByClassName('icon-pin')[0]).toBeInTheDocument();
    expect(screen.getByTestId('aside-test').getElementsByClassName('icon-close')[0]).toBeInTheDocument();
    expect(screen.getByTestId('aside-test').querySelector('[data-epo="overlay"]')).toHaveStyle('width: 500px');
    // Box-shadow is on the slider (drag handle), not the overlay
    expect(screen.getByTestId('aside-test').querySelector('[role="separator"]')).toHaveStyle(
      'box-shadow: var(--epods--box-shadow-forth-right);'
    );
  });

  test('should change to pinned mode when pin button is clicked', async () => {
    render(<AsideWithThemeDefault />);
    expect(screen.getByText('S', { selector: 'button' })).toBeInTheDocument();
    expect(screen.getByText('L', { selector: 'button' })).toBeInTheDocument();
    expect(screen.getByText('This is a test', { exact: false })).toBeInTheDocument();

    const pinButton = await waitFor(() => screen.getByTestId('aside-test').getElementsByClassName('icon-pin')[0]);
    expect(pinButton).toBeInTheDocument();

    userEvent.click(pinButton);

    await waitFor(() => {
      expect(screen.getByTestId('aside-test')).not.toHaveStyle('width: 0px');
      expect(screen.getByTestId('aside-test')).not.toHaveStyle('box-shadow: var(--epods--box-shadow-forth-right);');
    });
  });

  test('should close the aside when the close button is clicked', async () => {
    render(<AsideWithThemeDefault />);

    expect(screen.getByText('S', { selector: 'button' })).toBeInTheDocument();
    expect(screen.getByText('M', { selector: 'button' })).toBeInTheDocument();
    expect(screen.getByText('L', { selector: 'button' })).toBeInTheDocument();

    const closeButton = await waitFor(() => screen.getByTestId('aside-test').getElementsByClassName('icon-close')[0]);
    expect(closeButton).toBeInTheDocument();

    userEvent.click(closeButton);

    await waitFor(() => {
      expect(closeAside).toHaveBeenCalled();
      const asideComponent = screen.getByTestId('aside-test');
      expect(asideComponent.querySelector('[data-epo="overlay"]')).toHaveStyle('visibility: hidden;');
    });
  });

  test('should open aside when the Show button is clicked and after it was closed', async () => {
    // Create a controlled component with proper state management
    const ControlledAside = () => {
      const [isOpen, setIsOpen] = React.useState(true);

      return (
        <>
          <Button theme={'toggle'} onClick={() => setIsOpen(true)} data-testid="showTOC">
            Show TOC
          </Button>
          <div className={'d-flex bg-canvas overflow-hidden'} style={{ height: '600px' }}>
            <div>
              <Aside
                data-testid="aside-test"
                expanded={isOpen}
                onClose={() => setIsOpen(false)}
                pinMode={{ default: false }}
                containerSizes={[500, 800, 1200]}
                closeable
                defaultSizeIndex={0}
              >
                <p>Test content</p>
              </Aside>
            </div>
          </div>
        </>
      );
    };

    const ControlledAsideWithTheme = wrappedWithTheme(<ControlledAside />);
    render(<ControlledAsideWithTheme />);

    // Initially the aside should be visible
    expect(screen.getByTestId('aside-test').querySelector('[data-epo="overlay"]')).toHaveStyle('visibility: visible;');

    // Close the aside
    const closeButton = await waitFor(() => screen.getByTestId('aside-test').getElementsByClassName('icon-close')[0]);
    userEvent.click(closeButton);

    // After closing, the aside should be hidden
    await waitFor(() => {
      expect(screen.getByTestId('aside-test').querySelector('[data-epo="overlay"]')).toHaveStyle('visibility: hidden;');
    });

    // Click the Show TOC button to reopen
    userEvent.click(screen.getByText('Show TOC', { selector: 'button' }));

    // After reopening, the aside should be visible again
    await waitFor(() => {
      expect(screen.getByTestId('aside-test').querySelector('[data-epo="overlay"]')).toHaveStyle(
        'visibility: visible;'
      );
    });
  });
});

describe('Aside component with size variations', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  const setIsOpen = jest.fn();
  const closeAside = jest.fn();
  const changeSize = jest.fn();
  const pinMode = jest.fn();

  const baseProps = {
    'data-testid': 'aside-test',
    onClose: () => closeAside(),
    pinMode: { default: false },
    containerSizes: [500, 800, 1200],
    closeable: true,
    pinable: true,
    minimumOverlayWidth: 450,
    onSizeChanged: () => changeSize(),
    onPinModeChanged: () => pinMode(),
    defaultSizeIndex: -1,
  };

  const AsideWithThemeDefault = wrappedWithTheme(
    <>
      <Button
        data-testid="show-toc-test"
        theme={'toggle'}
        onClick={() => {
          setIsOpen();
        }}
      >
        Show TOC
      </Button>
      <div className={'d-flex bg-canvas overflow-hidden'} style={{ height: '600px' }}>
        <div>
          <Aside {...baseProps}>
            <p>
              This is a test! On this section there can be a variety of content, such as text, tables, images, videos,
              or whatever you can think and dream of.
            </p>
          </Aside>
        </div>
        <div>
          <div className={`p-m m-m bg border border-light rounded`}>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
              dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex
              ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu
              fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt
              mollit anim id est laborum.
            </p>
          </div>
        </div>
      </div>
    </>
  );

  afterEach(cleanup);

  expect.extend(toHaveNoViolations);

  test('should change to medium size when M button is clicked', async () => {
    render(<AsideWithThemeDefault />);

    const mediumButton = await waitFor(() => screen.getByText('M', { selector: 'button' }));
    expect(mediumButton).toBeInTheDocument();

    userEvent.click(mediumButton);

    await waitFor(() => {
      expect(changeSize).toHaveBeenCalled();
      expect(screen.getByTestId('aside-test').querySelector('[data-epo="overlay"]')).toHaveStyle('width: 800px');
    });
  });

  test('should change to large size when L button is clicked', async () => {
    render(<AsideWithThemeDefault />);

    const largeButton = await waitFor(() => screen.getByText('L', { selector: 'button' }));
    expect(largeButton).toBeInTheDocument();

    userEvent.click(largeButton);

    await waitFor(() => {
      expect(changeSize).toHaveBeenCalled();
      expect(screen.getByTestId('aside-test').querySelector('[data-epo="overlay"]')).toHaveStyle('width: 1200px');
    });
  });

  test('should change to small size when S button is clicked', async () => {
    render(<AsideWithThemeDefault />);

    expect(screen.getByText('S', { selector: 'button' })).toBeInTheDocument();

    expect(screen.getByText('This is a test', { exact: false })).toBeInTheDocument();

    fireEvent.click(screen.getByText('L', { selector: 'button' }));
    expect(changeSize).toHaveBeenCalled();

    fireEvent.click(screen.getByText('S', { selector: 'button' }));
    expect(screen.getByTestId('aside-test').querySelector('[data-epo="overlay"]')).toHaveStyle('width: 500px');
    expect(changeSize).toHaveBeenCalled();
  });

  test('Should have correct standard width for overlay which different sizes', async () => {
    const AsideWithThemeDefault = wrappedWithTheme(
      <div
        className={'d-flex bg-canvas overflow-hidden'}
        style={{ height: '600px', minHeight: '600px', minWidth: '1200px' }}
      >
        <div>
          <Aside {...baseProps}>
            <p>content aside.</p>
          </Aside>
        </div>
        <div>
          <div className={`p-m m-m bg border border-light rounded`}>
            <p>Some content more.</p>
          </div>
        </div>
      </div>
    );

    const { container, getByTestId, getByRole, getByLabelText } = render(<AsideWithThemeDefault />);
    const placeholder = container.querySelector('[data-epo="placeholder"]');
    const overlay = getByTestId('overlay');
    const buttonS = getByRole('button', { name: 'S' });
    const buttonM = getByRole('button', { name: 'M' });
    const buttonL = getByRole('button', { name: 'L' });
    const pinButton = getByLabelText('Pin Button');
    expect(placeholder).toBeInTheDocument();
    expect(overlay).toBeInTheDocument();
    expect(buttonS).toBeInTheDocument();
    expect(buttonM).toBeInTheDocument();
    expect(buttonL).toBeInTheDocument();
    expect(pinButton).toBeInTheDocument();

    expect(placeholder).toHaveStyle(`
      width: 0px;
    `);

    fireEvent.click(buttonS);
    await waitFor(() => {
      expect(overlay).toHaveStyle(`
        width: 500px;
      `);
      expect(placeholder).toHaveStyle(`
      width: 0px;
    `);
    });

    fireEvent.click(buttonM);
    await waitFor(() => {
      expect(overlay).toHaveStyle(`
        width: 800px;
      `);
      expect(placeholder).toHaveStyle(`
      width: 0px;
    `);
    });

    fireEvent.click(buttonL);
    await waitFor(() => {
      expect(overlay).toHaveStyle(`
        width: 1200px;
      `);
      expect(placeholder).toHaveStyle(`
      width: 0px;
    `);
    });

    fireEvent.click(pinButton);

    fireEvent.click(buttonS);
    await waitFor(() => {
      expect(placeholder).toHaveStyle(`
        width: 500px;
      `);
    });

    fireEvent.click(buttonM);
    await waitFor(() => {
      expect(placeholder).toHaveStyle(`
        width: 800px;
      `);
    });

    fireEvent.click(buttonL);
    await waitFor(() => {
      expect(placeholder).toHaveStyle(`
        width: 1200px;
      `);
    });
  });

  test('Should have correct initial width for placeholder overlay', async () => {
    const AsideWithThemeDefault = wrappedWithTheme(
      <div
        className={'d-flex bg-canvas overflow-hidden'}
        style={{ height: '600px', minHeight: '600px', minWidth: '1200px' }}
      >
        <div>
          <Aside {...baseProps} initialOverlayWidth={550}>
            <p>content aside.</p>
          </Aside>
        </div>
        <div>
          <div className={`p-m m-m bg border border-light rounded`}>
            <p>Some content more.</p>
          </div>
        </div>
      </div>
    );

    const { container, getByTestId, getByLabelText } = render(<AsideWithThemeDefault />);
    const placeholder = container.querySelector('[data-epo="placeholder"]');
    const draggable = container.querySelector('[draggable="true"]') as Element | Node | Document | Window;
    const pinButton = getByLabelText('Pin Button');
    const overlay = getByTestId('overlay');

    expect(draggable).toHaveStyle(`
      cursor: default;
    `);

    expect(overlay).toHaveStyle(`
      width: 550px;
    `);

    expect(placeholder).toHaveStyle(`
      width: 0px;
    `);

    fireEvent.dragStart(draggable);
    await waitFor(() => {
      expect(draggable).toHaveStyle(`
        cursor: context-menu;
      `);
    });

    fireEvent.click(pinButton);

    await waitFor(() => {
      expect(placeholder).toHaveStyle(`
        width: 550px;
      `);
    });
  });
});
