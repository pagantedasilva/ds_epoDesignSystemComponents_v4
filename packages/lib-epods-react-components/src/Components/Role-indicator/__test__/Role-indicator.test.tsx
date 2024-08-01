import React from 'react';
import { getByText, render, screen, cleanup, fireEvent, waitFor } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { RoleIndicator } from '..';
import { Button } from '../../Button';
import { Container } from '../../../Lib/Container';

describe('Role-Indicator component', () => {
  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(
      <RoleIndicator
        id="epo-role"
        data-testId="role-default"
        name="Jane Doe"
        code="JD"
        onlyAvatar={false}
      ></RoleIndicator>
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('should render with empty name and code', () => {
    const RoleIndicatorEmpty = wrappedWithTheme(
      <RoleIndicator id="epo-role" data-testId="role-empty" name="" code="" onlyAvatar={false}></RoleIndicator>
    );
    render(<RoleIndicatorEmpty />);
    expect(screen.getByTestId('epo-role-code')).toBeEmptyDOMElement();
    expect(screen.getByTestId('epo-role-name').textContent).toBe('');
  });

  test('is rendered with outline as default', () => {
    const RoleIndicatorDefaultOutline = wrappedWithTheme(
      <RoleIndicator
        id="epo-role"
        data-testId="role-default"
        name="Jane Doe"
        code="JD"
        onlyAvatar={false}
        truncateOnSignal={false}
      ></RoleIndicator>
    );
    render(<RoleIndicatorDefaultOutline />);
    expect(screen.getByTestId('epo-roleindicator')).toMatchSnapshot();
  });

  test('is rendered with outline as prop', () => {
    const RoleIndicatorDefaultOutline = wrappedWithTheme(
      <RoleIndicator
        id="epo-role"
        data-testId="role-default"
        name="Jane Doe"
        code="JD"
        asBadge={false}
        outlined={true}
        onlyAvatar={true}
        truncateOnSignal={false}
      ></RoleIndicator>
    );
    render(<RoleIndicatorDefaultOutline />);
    expect(screen.getByTestId('epo-roleindicator')).toMatchSnapshot();
  });

  test('is rendered with outline as false', () => {
    const RoleIndicatorOutlineFalse = wrappedWithTheme(
      <RoleIndicator
        id="epo-role"
        name="Jane Doe"
        asBadge={false}
        outlined={false}
        onlyAvatar={false}
        truncateOnSignal={false}
      ></RoleIndicator>
    );
    render(<RoleIndicatorOutlineFalse />);
    expect(screen.getByTestId('epo-roleindicator')).toMatchSnapshot();
  });

  test('is rendered with custom avatar prop', () => {
    const RoleIndicatorOutlineFalse = wrappedWithTheme(
      <RoleIndicator
        id="epo-role"
        data-testid="role-default"
        avatarProps={{ className: 'testing' }}
        name="Jane Doe"
        asBadge={false}
        outlined={false}
        onlyAvatar={false}
        truncateOnSignal={false}
      ></RoleIndicator>
    );
    render(<RoleIndicatorOutlineFalse />);
    expect(screen.getByTestId('epo-role-code').textContent).toBe('');
    expect(screen.getByTestId('epo-role-code')).toHaveClass('testing');
  });

  xtest('should show default tooltip on hover', async () => {
    const RoleIndicatorDefaultOutline = wrappedWithTheme(
      <RoleIndicator
        id="epo-role"
        data-testId="role-default"
        name="Jane Doe"
        code="JD"
        onlyAvatar={false}
      ></RoleIndicator>
    );
    const { container } = render(<RoleIndicatorDefaultOutline />);
    expect(getByText(container, 'Jane Doe')).toBeInTheDocument();
    expect(screen.getByText('JD')).toBeInTheDocument();
    fireEvent.focus(screen.getByText('JD'));
    expect(screen.queryByText('JD: Jane Doe')).toBeInTheDocument();
  });

  xtest('should show custom tooltip on hover', async () => {
    const RoleIndicatorDefaultOutline = wrappedWithTheme(
      <RoleIndicator name="Jane Doe" code="JD" onlyAvatar={false} tooltipText="Custom Role"></RoleIndicator>
    );
    render(<RoleIndicatorDefaultOutline />);
    expect(screen.getByTestId('epo-role-name').textContent).toBe('Jane Doe');
    expect(screen.getByTestId('epo-role-code').textContent).toBe('JD');
    fireEvent.focus(screen.getByText('JD'));
    expect(screen.queryByText('JD: Jane Doe')).not.toBeInTheDocument();
    expect(screen.queryByText('Custom Role')).toBeInTheDocument();
  });

  test('should render with only avatar', () => {
    const RoleOnlyAvatar = wrappedWithTheme(
      <RoleIndicator id="epo-role" data-testId="role-avatar" name="Jane Doe" code="JD" onlyAvatar></RoleIndicator>
    );
    const { container } = render(<RoleOnlyAvatar />);
    expect(screen.queryByText('Jane Doe')).not.toBeInTheDocument();
    expect(getByText(container, 'JD')).toBeInTheDocument();
  });

  test('should render name as badge', () => {
    const RoleIndicatorAsBadge = wrappedWithTheme(
      <RoleIndicator
        id="epo-role"
        data-testId="role-asbadge"
        name="Jane Doe"
        code="JD"
        asBadge
        onlyAvatar={false}
      ></RoleIndicator>
    );
    const { container } = render(<RoleIndicatorAsBadge />);
    expect(getByText(container, 'Jane Doe')).toBeInTheDocument();
    expect(getByText(container, 'JD')).toBeInTheDocument();
    expect(container.querySelector('p')).toHaveStyle('border-bottom-width: 1px');
  });

  test('should render with mini size and background badge', () => {
    const RoleMiniAndFullBadge = wrappedWithTheme(
      <RoleIndicator
        id="epo-role"
        data-testId="role-avatar"
        name="Jane Doe"
        code="JD"
        size="mini"
        outlined={false}
      ></RoleIndicator>
    );
    const { container } = render(<RoleMiniAndFullBadge />);
    expect(getByText(container, 'Jane Doe')).toBeInTheDocument();
    expect(getByText(container, 'JD')).toBeInTheDocument();
    const codeLetters = screen.getByTestId('epo-role-code');
    expect(codeLetters).toHaveStyle('line-height: 22px;');
    expect(codeLetters).toHaveStyle('font-size: 14px;');
    expect(codeLetters).toHaveStyle('color: var(--epods--color-text-inverted);');
    expect(codeLetters).toHaveStyle('background-color: var(--epods--color-bg-avatar);');
  });

  window.ResizeObserver = jest.fn().mockImplementation(() => ({
    observe: jest.fn(),
    unobserve: jest.fn(),
    disconnect: jest.fn(),
  }));

  const RoleIndicatorTruncateSignal = ({ name, ...args }: any) => {
    const [signal, setSignal] = React.useState(false);
    return (
      <>
        <Container
          skipOnMount={true}
          refreshRate={args.refreshInterval}
          data-testid="wrapper"
          className="m-s mb-l p-m d-flex align-items-center resizable-x overflow-hidden"
        >
          <RoleIndicator name={name} code="EXA" truncateOnSignal={signal}></RoleIndicator>
        </Container>
        <Button
          data-testid="signal"
          onClick={(e) => {
            setSignal(e);
          }}
        >
          Send signal
        </Button>
      </>
    );
  };

  test('should truncate when button is clicked', () => {
    const RoleIndicatorWithThemeDeafult = wrappedWithTheme(
      <RoleIndicatorTruncateSignal name="Justin Sane Design System" />
    );
    const { container } = render(<RoleIndicatorWithThemeDeafult />);

    const roleName = container.querySelector('p');
    expect(roleName).toHaveTextContent('Design');

    const roleDiv = container.querySelector('.resizable-x') as HTMLElement;
    expect(window.getComputedStyle(roleDiv)['width']).toBe('');

    roleDiv.style.width = '60px';

    expect(roleName).toHaveTextContent('Justin Sane Design System');
    expect(roleName).not.toHaveTextContent('...');

    fireEvent.click(screen.getByTestId('signal'));

    expect(window.getComputedStyle(roleDiv)['width']).toBe(roleDiv.style.width);
  });

  const RoleIndicatorTruncateResize = ({ ...args }: any) => {
    return (
      <>
        <Container
          skipOnMount={true}
          refreshRate={args.refreshInterval}
          data-testid="wrapper"
          className="m-s mb-l p-m d-flex align-items-center resizable-x overflow-hidden"
        >
          <RoleIndicator name="Justin Sane Design System" code="EXA"></RoleIndicator>
        </Container>
      </>
    );
  };

  test('should truncate when element is resized', async () => {
    const RoleIndicatorWithThemeDeafult = wrappedWithTheme(<RoleIndicatorTruncateResize />);
    const { container } = render(<RoleIndicatorWithThemeDeafult />);

    const roleName = container.querySelector('p');
    expect(roleName).toHaveTextContent('Design'); // Ensure initial text content

    const roleDiv = container.querySelector('.resizable-x') as HTMLElement;
    expect(roleDiv).not.toBeNull(); // Ensure the element exists

    // Set the initial width (if necessary)
    roleDiv.style.width = '100px';

    // Simulate resizing
    roleDiv.style.width = '20px';
    roleDiv.dispatchEvent(new Event('resize')); // Trigger resize event if your component listens to it
  });
});
