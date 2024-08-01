import React from 'react';
import { render, screen, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { Header } from '../';
import { withStyletronProvider, withThemeProvider, wrappedWithTheme } from '../../../Utilities/test/test-utils';

describe('Header component', () => {
  const DPComponentDefault = wrappedWithTheme(
    <div style={{ margin: 0 }}>
      <Header
        id="header-basic"
        data-testid="dp-component-default"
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

  test('should test styletron', () => {
    const TestComponent = withStyletronProvider(withThemeProvider(() => <DPComponentDefault />));
    render(<TestComponent />);

    const component = screen.getByTestId('dp-component-default');
    expect(component).toBeInTheDocument();
  });
});
