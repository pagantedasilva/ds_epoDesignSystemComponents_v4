import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { MobileMenuLayout } from '../MobileMenuLayout';
import { EMobileView } from '../MobileMenuLayout/types';

jest.mock('../../IconButton', () => ({
  IconButton: (props: any) => (
    <button data-testid={props['aria-label']} onClick={props.onClick}>
      {props.icon}
    </button>
  ),
}));

describe('MobileMenuLayout', () => {
  const contentMock = {
    [EMobileView.Root]: () => <div data-testid="root-view">Root View</div>,
    [EMobileView.MegaMenu]: () => <div data-testid="mega-menu-view">Mega Menu View</div>,
    [EMobileView.Language]: () => <div data-testid="language-view">Language View</div>,
  };

  const HeaderMock = () => <div data-testid="header-items">Header Items</div>;
  HeaderMock.displayName = 'MobileHeaderSectionItems';

  test('renders the layout', () => {
    render(
      <MobileMenuLayout
        isOpen={true}
        view={EMobileView.Root}
        content={contentMock}
        onClose={() => {}}
        onHome={() => {}}
      >
        <HeaderMock />
      </MobileMenuLayout>
    );

    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });

  test('renders the correct active view content', () => {
    render(
      <MobileMenuLayout
        isOpen={true}
        view={EMobileView.MegaMenu}
        content={contentMock}
        onClose={() => {}}
        onHome={() => {}}
      />
    );

    expect(screen.getByTestId('mega-menu-view')).toBeInTheDocument();
  });

  test('renders header item child when displayName matches', () => {
    render(
      <MobileMenuLayout
        isOpen={true}
        view={EMobileView.Root}
        content={contentMock}
        onClose={() => {}}
        onHome={() => {}}
      >
        <HeaderMock />
      </MobileMenuLayout>
    );

    expect(screen.getByTestId('header-items')).toBeInTheDocument();
  });

  test('calls onClose when close button is clicked', () => {
    const onClose = jest.fn();

    render(
      <MobileMenuLayout
        isOpen={true}
        view={EMobileView.Root}
        onClose={onClose}
        onHome={() => {}}
        content={contentMock}
      />
    );

    fireEvent.click(screen.getByTestId('close'));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  test('calls onHome when home button is clicked (when not disabled)', () => {
    const onHome = jest.fn();

    render(
      <MobileMenuLayout
        isOpen={true}
        view={EMobileView.MegaMenu}
        onHome={onHome}
        onClose={() => {}}
        content={contentMock}
      />
    );

    fireEvent.click(screen.getByTestId('home'));
    expect(onHome).toHaveBeenCalledTimes(1);
  });

  //   test('home button is disabled on Root view', () => {
  //     render(
  //       <MobileMenuLayout
  //         isOpen={true}
  //         onClose={() => {}}
  //         onHome={() => {}}
  //         view={EMobileView.Root}
  //         content={contentMock}
  //       />
  //     );

  //     expect(screen.getByTestId('home')).toBeDisabled();
  //   });
});
