import React from 'react';

import { cleanup, render, fireEvent } from '@testing-library/react';
import { ArrowDirection, FocusManager, FocusManagerProps, useFocusManager } from '..';

describe('FocusManager', () => {
  afterEach(() => cleanup());

  const menuRole = 'menu';
  const invisibleElementText = 'Invisible element';
  const hiddenElementText = 'hidden element';

  const FocusManagerSetup = ({
    renderInvisible,
    renderHidden,
    ...props
  }: FocusManagerProps & { renderInvisible?: boolean; renderHidden?: boolean }) => (
    <FocusManager {...props}>
      <div>
        <ul role={menuRole}>
          {Array.from({ length: 5 }).map((_, index) => (
            <li tabIndex={0} aria-label={`item ${index}`} key={index}>
              item {index}
            </li>
          ))}
          {renderInvisible && (
            <li style={{ opacity: 0 }} tabIndex={0}>
              {invisibleElementText}
            </li>
          )}
          {!!props.whitelistSelector && (
            <div role="menuitem" tabIndex={0}>
              whitelist item
            </div>
          )}
          {renderHidden && (
            <li style={{ display: 'none' }} tabIndex={0}>
              {hiddenElementText}
            </li>
          )}
        </ul>
      </div>
    </FocusManager>
  );

  //
  // Simple navigation
  //

  describe('Simple navigation', () => {
    [
      { direction: ArrowDirection.LeftRight, key: 'ArrowRight', backwardsKey: 'ArrowLeft' },
      { direction: ArrowDirection.UpDown, key: 'ArrowDown', backwardsKey: 'ArrowUp' },
    ].forEach(({ direction, key, backwardsKey }) => {
      const directionTitle = direction === ArrowDirection.LeftRight ? 'horizontal' : 'vertical';

      const navigationSetup = ({ enableLooping = false }: { enableLooping?: boolean } = {}) => {
        const { getByRole } = render(<FocusManagerSetup direction={direction} enableLooping={enableLooping} />);

        const getActiveElement = () => document.activeElement;

        const navigateAndExpect = ({ key, expectedElement }: { key: string; expectedElement: Node }) => {
          fireEvent.keyDown(ulMenu, { key });

          expect(getActiveElement()).toEqual(expectedElement);
        };

        const ulMenu = getByRole(menuRole);

        const elementMap = { first: ulMenu.childNodes[0], last: ulMenu.childNodes[ulMenu.childNodes.length - 1] };

        const expectedElement = enableLooping ? elementMap.last : elementMap.first;

        navigateAndExpect({ key: enableLooping ? backwardsKey : key, expectedElement });

        if (enableLooping) navigateAndExpect({ key, expectedElement: elementMap.first });

        ['Home', 'End', 'Space'].forEach((key) =>
          navigateAndExpect({ key, expectedElement: key === 'Home' ? elementMap.first : elementMap.last })
        );
      };

      it(`should properly navigate for ${directionTitle} direction`, () => navigationSetup());

      it(`should properly navigate backwards for ${directionTitle} direction`, () =>
        navigationSetup({ enableLooping: true }));
    });
  });

  describe('Advanced navigation', () => {
    const setupMenu = (props?: FocusManagerProps & { renderInvisible?: boolean; renderHidden?: boolean }) => {
      const { getByRole, getByText } = render(<FocusManagerSetup {...props} />);

      const ulMenu = getByRole(menuRole);

      return {
        ulMenu,
        getByRole,
        getByText,
      };
    };

    it('should navigate to whitelist element', () => {
      const { ulMenu, getByRole } = setupMenu({ whitelistSelector: 'div[role="menuitem"]' });

      fireEvent.keyDown(ulMenu, { key: 'End' });

      const whitelistedDiv = getByRole('menuitem');

      const activeEl = document.activeElement;

      expect(activeEl).toEqual(whitelistedDiv);
    });

    it('should not focus invisible elements', () => {
      const { ulMenu, getByText } = setupMenu({ renderInvisible: true });

      fireEvent.keyDown(ulMenu, { key: 'End' });

      const invisibleElement = getByText(invisibleElementText);

      const activeEl = document.activeElement;

      expect(activeEl).not.toEqual(invisibleElement);

      expect(activeEl).toEqual(ulMenu.childNodes[ulMenu.childNodes.length - 2]);
    });

    [{ includeHidden: true }, { includeHidden: false }].forEach(({ includeHidden }) => {
      it(`should ${includeHidden ? '' : 'not'} focus hidden elements when 'includeHidden' prop is ${includeHidden}`, () => {
        const { ulMenu, getByText } = setupMenu({ renderHidden: true, includeHidden });

        fireEvent.keyDown(ulMenu, { key: 'End' });

        const hiddenElement = getByText(hiddenElementText);

        const activeEl = document.activeElement;

        if (includeHidden) {
          expect(activeEl).toEqual(hiddenElement);
        } else {
          expect(activeEl).not.toEqual(hiddenElement);
        }
      });
    });

    it('should not focus an active element twice', () => {
      const { ulMenu } = setupMenu();

      (ulMenu.childNodes[0] as HTMLElement).focus();

      fireEvent.keyDown(ulMenu, { key: 'ArrowRight' });

      const activeEl = document.activeElement;

      expect(activeEl).toEqual(ulMenu.childNodes[1]);
    });

    [
      { direction: ArrowDirection.LeftRight, ignoredKeys: ['ArrowDown', 'ArrowUp'] },
      { direction: ArrowDirection.UpDown, ignoredKeys: ['ArrowRight', 'ArrowLeft'] },
    ].forEach(({ direction, ignoredKeys }) => {
      const directionTitle = direction === ArrowDirection.LeftRight ? 'horizontal' : 'vertical';

      ignoredKeys.forEach((key) => {
        it(`should do nothing when ${key} is pressed with ${directionTitle} direction`, () => {
          const { ulMenu } = setupMenu({ direction });

          (ulMenu.childNodes[0] as HTMLElement).focus();

          fireEvent.keyDown(ulMenu, { key });

          expect(document.activeElement).toEqual(ulMenu.childNodes[0]);
        });
      });
    });

    [
      { direction: ArrowDirection.LeftRight, key: 'ArrowLeft' },
      { direction: ArrowDirection.UpDown, key: 'ArrowUp' },
    ].forEach(({ direction, key }) => {
      const directionTitle = direction === ArrowDirection.LeftRight ? 'horizontal' : 'vertical';

      it(`should move to previous element when ${key} is pressed from the middle with looping enabled for ${directionTitle} direction`, () => {
        const { ulMenu } = setupMenu({ direction, enableLooping: true });

        (ulMenu.childNodes[2] as HTMLElement).focus();

        fireEvent.keyDown(ulMenu, { key });

        expect(document.activeElement).toEqual(ulMenu.childNodes[1]);
      });
    });

    it('should stay on last element when End is pressed while already on the last element', () => {
      const { ulMenu } = setupMenu();

      const lastItem = ulMenu.childNodes[ulMenu.childNodes.length - 1] as HTMLElement;

      lastItem.focus();

      fireEvent.keyDown(ulMenu, { key: 'End' });

      expect(document.activeElement).toEqual(lastItem);
    });
  });

  describe('Edge cases', () => {
    it('should return null when FocusManager has no children', () => {
      const { container } = render(<FocusManager direction={ArrowDirection.LeftRight} />);

      expect(container.firstChild).toBeNull();
    });

    it('should throw when useFocusManager is used outside FocusManager', () => {
      const BadComponent = () => {
        useFocusManager();
        return null;
      };

      expect(() => render(<BadComponent />)).toThrow('useFocusManager must be used within a FocusManager');
    });
  });
});
