import React from 'react';
import { render, screen, cleanup, fireEvent } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { Header, HeaderNeutral } from '../';
import { withStyletronProvider, withThemeProvider, wrappedWithTheme } from '../../../Utilities/test/test-utils';

describe('Header component', () => {
  const DPComponentDefault = wrappedWithTheme(
    <div style={{ margin: 0 }}>
      <Header
        id="header-basic"
        logo={'./EPO-logo.gif'}
        appName="This is a title"
        globalMenu
        onClickGlobalMenu={() => {}}
        leftSide={<div></div>}
        rightSide={<div></div>}
        backgroundColor="white"
        zIndex={100}
        className="foo"
      />
    </div>
  );

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<DPComponentDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered with apps base icon', () => {
    const { container } = render(<DPComponentDefault />);
    expect(container.querySelector('.icon-apps')).toBeInTheDocument();
  });

  test('should have custom classname', () => {
    const { container } = render(<DPComponentDefault />);
    expect(container.querySelector('.foo')).toBeInTheDocument();
  });

  // xtest('should test styletron', () => {
  //   const TestComponent = withStyletronProvider(withThemeProvider(() => <DPComponentDefault />));
  //   const { container } = render(<TestComponent />);
  // });

  test('logo has correct styles', () => {
    const { getByAltText } = render(<DPComponentDefault />);
    const logo = getByAltText('Logo European Patent Office');

    expect(logo).toBeInTheDocument();
    expect(logo).toHaveStyle('width: auto');
    expect(logo).toHaveStyle('height: 100%');
  });

  test('applies default backgroundColor when not provided', () => {
    const DPComponentDefault = wrappedWithTheme(
      <div>
        <Header />
      </div>
    )
    
    const { getByRole } = render(<DPComponentDefault />);
    const header = getByRole('banner');
    expect(header).toHaveStyle('background-color: var(--epods--color-bg)');
  });

  test('applies provided backgroundColor, zIndex, and custom className', () => {
    const DPComponentCustom = wrappedWithTheme(
      <div>
        <Header backgroundColor="pink" zIndex={911} className="customized_nice_class" />
      </div>
    );
    const { getByRole } = render(<DPComponentCustom />);
    const header = getByRole('banner');
  
    expect(header).toHaveStyle('background-color: pink');
    expect(header).toHaveStyle('z-index: 911');
    expect(header.className).toContain('customized_nice_class');
  });

  test('renders HeaderTitle with correct appName and styles', () => {
    const appName = "Nice customized appName";
  
    const DPComponentWithHeaderTitle = wrappedWithTheme(
      <div>
        <Header
          appName={appName}
        />
      </div>
    );
    const { getByText } = render(<DPComponentWithHeaderTitle />);
    const headerTitle = getByText(appName);

    expect(headerTitle).toBeInTheDocument();
    expect(headerTitle).toHaveStyle('margin-bottom: 0');
    expect(headerTitle).toHaveStyle('margin-top: 0');
    expect(headerTitle).toHaveStyle('font-weight: 100');
    expect(headerTitle).toHaveStyle('font-family: var(--epods--font-base-semibold)');
    expect(headerTitle).toHaveStyle('margin-left: var(--epods--header-menu-margin-right)');
    expect(headerTitle).toHaveStyle('padding-right: 0');
    expect(headerTitle).toHaveStyle('overflow: hidden');
    expect(headerTitle).toHaveStyle('text-overflow: ellipsis');
    expect(headerTitle).toHaveStyle('white-space: nowrap');
  });

  test('renders rightSide content inside HeaderSubContainer', () => {
    const DPComponentWithRightSide = wrappedWithTheme(
      <Header rightSide={<div>Nice rightSide customized</div>} />
    );
  
    const { getByText } = render(<DPComponentWithRightSide />);
    const rightSideContent = getByText('Nice rightSide customized');
    expect(rightSideContent).toBeInTheDocument();
  });

  test('renders HeaderGlobalMenu with correct styles and handles onClick', () => {
    const onClickGlobalMenu = jest.fn(); // Mock de la función onClickDrawer
  
    const DPComponentWithGlobalMenu = wrappedWithTheme(
      <Header 
        globalMenu={<div>nice globalmenu customized</div>} 
        onClickGlobalMenu={onClickGlobalMenu} 
      />
    );
  
    const { getByLabelText } = render(<DPComponentWithGlobalMenu />);
    const globalMenuButton = getByLabelText('Global menu');
  
    expect(globalMenuButton).toHaveStyle({
      border: '0',
      backgroundColor: 'transparent',
      marginLeft: 'var(--epods--header-menu-margin-left)',
      padding: '0',
      display: 'inline-flex',
      cursor: 'pointer',
    });
  
    fireEvent.click(globalMenuButton);
    expect(onClickGlobalMenu).toHaveBeenCalled();
  });

  const DPComponentNeutralDefault = wrappedWithTheme(
    <div style={{ margin: 0 }}>
      <HeaderNeutral
        id="header-basic"
        logo={'./EPO-logo.gif'}
        appName="This is a title"
        globalMenu
        onClickGlobalMenu={() => {}}
        leftSide={<div></div>}
        rightSide={<div></div>}
        backgroundColor="white"
        zIndex={100}
        className="foo"
      />
    </div>
  );

  test('header neutral has no a11y errors', async () => {
    const { container } = render(<DPComponentNeutralDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('header neutral is rendered with apps base icon', () => {
    const { container } = render(<DPComponentNeutralDefault />);
    expect(container.querySelector('.icon-apps')).toBeInTheDocument();
  });

  test('header neutral should have custom classname', () => {
    const { container } = render(<DPComponentNeutralDefault />);
    expect(container.querySelector('.foo')).toBeInTheDocument();
  });

  test('logo header neutral has correct styles', () => {
    const { getByAltText } = render(<DPComponentNeutralDefault />);
    const logo = getByAltText('Logo European Patent Office');

    expect(logo).toBeInTheDocument();
    expect(logo).toHaveStyle('width: auto');
    expect(logo).toHaveStyle('height: 100%');
  });

  test('header neutral applies default backgroundColor when not provided', () => {
    const DPComponentNeutralDefault = wrappedWithTheme(
      <div>
        <Header />
      </div>
    )
    
    const { getByRole } = render(<DPComponentNeutralDefault />);
    const header = getByRole('banner');
    expect(header).toHaveStyle('background-color: var(--epods--color-bg)');
  });

  test('header neutral applies provided backgroundColor, zIndex, and custom className', () => {
    const DPComponentNeutralCustom = wrappedWithTheme(
      <div>
        <HeaderNeutral backgroundColor="pink" zIndex={911} className="customized_nice_class" />
      </div>
    );
    const { getByRole } = render(<DPComponentNeutralCustom />);
    const header = getByRole('banner');
  
    expect(header).toHaveStyle('background-color: pink');
    expect(header).toHaveStyle('z-index: 911');
    expect(header.className).toContain('customized_nice_class');
  });

  test('header neutral renders HeaderTitle with correct appName and styles', () => {
    const appName = "Nice customized appName";
  
    const DPComponentWithHeaderNeutralTitle = wrappedWithTheme(
      <div>
        <HeaderNeutral
          appName={appName}
        />
      </div>
    );
    const { getByText } = render(<DPComponentWithHeaderNeutralTitle />);
    const headerTitle = getByText(appName);

    expect(headerTitle).toBeInTheDocument();
    expect(headerTitle).toHaveStyle('margin-bottom: 0');
    expect(headerTitle).toHaveStyle('margin-top: 0');
    expect(headerTitle).toHaveStyle('font-weight: 100');
    expect(headerTitle).toHaveStyle('font-family: var(--epods--font-base-semibold)');
    expect(headerTitle).toHaveStyle('margin-left: var(--epods--header-menu-margin-right)');
    expect(headerTitle).toHaveStyle('padding-right: 0');
    expect(headerTitle).toHaveStyle('overflow: hidden');
    expect(headerTitle).toHaveStyle('text-overflow: ellipsis');
    expect(headerTitle).toHaveStyle('white-space: nowrap');
  });

  test('header neutral renders rightSide content inside HeaderSubContainer', () => {
    const DPComponentNeutralWithRightSide = wrappedWithTheme(
      <Header rightSide={<div>Nice rightSide customized</div>} />
    );
  
    const { getByText } = render(<DPComponentNeutralWithRightSide />);
    const rightSideContent = getByText('Nice rightSide customized');
    expect(rightSideContent).toBeInTheDocument();
  });

  test('header neutral renders HeaderGlobalMenu with correct styles and handles onClick', () => {
    const onClickGlobalMenu = jest.fn(); // Mock de la función onClickDrawer
  
    const DPComponentNeutralWithGlobalMenu = wrappedWithTheme(
      <Header 
        globalMenu={<div>nice globalmenu customized</div>} 
        onClickGlobalMenu={onClickGlobalMenu} 
      />
    );
  
    const { getByLabelText } = render(<DPComponentNeutralWithGlobalMenu />);
    const globalMenuButton = getByLabelText('Global menu');
  
    expect(globalMenuButton).toHaveStyle({
      border: '0',
      backgroundColor: 'transparent',
      marginLeft: 'var(--epods--header-menu-margin-left)',
      padding: '0',
      display: 'inline-flex',
      cursor: 'pointer',
    });
  
    fireEvent.click(globalMenuButton);
    expect(onClickGlobalMenu).toHaveBeenCalled();
  });

});
