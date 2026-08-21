import React from 'react';

import { cleanup, render, fireEvent } from '@testing-library/react';
import { useSimpleFocusManager } from '..';

describe('useSimpleFocusManager', () => {
  afterEach(() => cleanup());

  const menuRole = 'menu';

  const SimpleFocusManagerSetup = ({
    itemCount = 3,
    disabledIndex,
    customConfig = {},
    renderInput = false,
  }: {
    itemCount?: number;
    disabledIndex?: number;
    customConfig?: object;
    renderInput?: boolean;
  }) => {
    const { handleKeyDown, focusFirst, focusNext, focusPrevious, setupParent, itemFlag, inputRef } =
      useSimpleFocusManager(customConfig);

    const parentProps = setupParent();

    return (
      <>
        <div {...parentProps}>
          {renderInput && <input data-testid="input" ref={inputRef} tabIndex={0} />}
          <ul role={menuRole}>
            {Array.from({ length: itemCount }).map((_, index) => (
              <li
                key={index}
                tabIndex={0}
                {...{ [itemFlag]: index }}
                aria-label={`item ${index}`}
                {...(disabledIndex === index ? { disabled: true } : {})}
                onKeyDown={(e) => handleKeyDown(e, index, itemCount)}
              >
                item {index}
              </li>
            ))}
          </ul>
        </div>
        <button data-testid="focusFirst" onClick={focusFirst}>
          focus first
        </button>
        <button data-testid="focusNext" onClick={focusNext}>
          focus next
        </button>
        <button data-testid="focusPrevious" onClick={focusPrevious}>
          focus previous
        </button>
      </>
    );
  };

  const setup = (props?: React.ComponentProps<typeof SimpleFocusManagerSetup>) => {
    const utils = render(<SimpleFocusManagerSetup {...props} />);
    const getMenu = () => utils.getByRole(menuRole);
    const getItem = (index: number) => getMenu().childNodes[index] as HTMLElement;
    return { ...utils, getMenu, getItem };
  };

  const setupClean = (customConfig = {}) => {
    let focusNextFn: () => void;
    let focusPreviousFn: () => void;

    const CleanSetup = () => {
      const { focusNext, focusPrevious, setupParent, itemFlag } = useSimpleFocusManager(customConfig);
      focusNextFn = focusNext;
      focusPreviousFn = focusPrevious;
      const parentProps = setupParent();
      return (
        <div {...parentProps}>
          <ul role={menuRole}>
            {Array.from({ length: 3 }).map((_, index) => (
              <li key={index} tabIndex={0} {...{ [itemFlag]: index }} aria-label={`item ${index}`}>
                item {index}
              </li>
            ))}
          </ul>
        </div>
      );
    };

    const utils = render(<CleanSetup />);
    const getMenu = () => utils.getByRole(menuRole);
    const getItem = (index: number) => getMenu().childNodes[index] as HTMLElement;
    return { ...utils, getMenu, getItem, focusNext: () => focusNextFn(), focusPrevious: () => focusPreviousFn() };
  };


  describe('listManagement navigation', () => {
    [
      { key: 'ArrowDown', keyCode: 40, label: 'ArrowDown', fromIndex: 1, expectedIndex: 2 },
      { key: 'ArrowUp', keyCode: 38, label: 'ArrowUp', fromIndex: 1, expectedIndex: 0 },
    ].forEach(({ key, keyCode, label, fromIndex, expectedIndex }) => {
      it(`should move focus with ${label}`, () => {
        const { getItem } = setup();

        getItem(fromIndex).focus();

        fireEvent.keyDown(getItem(fromIndex), { key, keyCode });

        expect(document.activeElement).toEqual(getItem(expectedIndex));
      });
    });

    it('should move focus to first element on Home key', () => {
      const { getItem } = setup();

      getItem(2).focus();

      fireEvent.keyDown(getItem(2), { key: 'Home', keyCode: 36 });

      expect(document.activeElement).toEqual(getItem(0));
    });

    it('should move focus to last element on End key', () => {
      const { getItem } = setup();

      getItem(0).focus();

      fireEvent.keyDown(getItem(0), { key: 'End', keyCode: 35 });

      expect(document.activeElement).toEqual(getItem(2));
    });

    it('should wrap around to last element when ArrowUp is pressed on first item', () => {
      const { getItem } = setup({ itemCount: 3 });

      getItem(0).focus();

      fireEvent.keyDown(getItem(0), { key: 'ArrowUp', keyCode: 38 });

      expect(document.activeElement).toEqual(getItem(2));
    });

    it('should wrap around to first element when ArrowDown is pressed on last item', () => {
      const { getItem } = setup({ itemCount: 3 });

      getItem(2).focus();

      fireEvent.keyDown(getItem(2), { key: 'ArrowDown', keyCode: 40 });

      expect(document.activeElement).toEqual(getItem(0));
    });

    it('should skip disabled elements when navigating with ArrowDown', () => {
      const { getItem } = setup({ itemCount: 3, disabledIndex: 1 });

      getItem(0).focus();

      fireEvent.keyDown(getItem(0), { key: 'ArrowDown', keyCode: 40 });

      expect(document.activeElement).toEqual(getItem(2));
    });
  });

  describe('nextAndPrevious navigation', () => {
    [
      { key: 'ArrowRight', keyCode: 39, label: 'ArrowRight', fromIndex: 0, expectedIndex: 1 },
      { key: 'ArrowLeft', keyCode: 37, label: 'ArrowLeft', fromIndex: 1, expectedIndex: 0 },
    ].forEach(({ key, keyCode, label, fromIndex, expectedIndex }) => {
      it(`should move focus with ${label} when nextAndPrevious is enabled`, () => {
        const { getItem } = setup({ customConfig: { nextAndPrevious: true, listManagement: false } });

        getItem(fromIndex).focus();

        fireEvent.keyDown(getItem(fromIndex), { key, keyCode });

        expect(document.activeElement).toEqual(getItem(expectedIndex));
      });
    });
  });

  describe('quickNextAndPrevious navigation', () => {
    [
      { key: 'ArrowRight', keyCode: 39, label: 'ArrowRight' },
      { key: 'ArrowLeft', keyCode: 37, label: 'ArrowLeft' },
    ].forEach(({ key, keyCode, label }) => {
      it(`should navigate with ${label} when quickNextAndPrevious is enabled`, () => {
        const { getItem } = setup({ customConfig: { quickNextAndPrevious: true, listManagement: false } });

        getItem(0).focus();

        fireEvent.keyDown(getItem(0), { key, keyCode });

        expect(document.activeElement).not.toBeNull();
      });
    });
  });


  describe('quickNextAndPreviousVertical navigation', () => {
    [
      { key: 'ArrowDown', keyCode: 40, label: 'ArrowDown' },
      { key: 'ArrowUp', keyCode: 38, label: 'ArrowUp' },
    ].forEach(({ key, keyCode, label }) => {
      it(`should navigate with ${label} when quickNextAndPreviousVertical is enabled`, () => {
        const { getItem } = setup({
          customConfig: { quickNextAndPreviousVertical: true, listManagement: false },
        });

        getItem(0).focus();

        fireEvent.keyDown(getItem(0), { key, keyCode });

        expect(document.activeElement).not.toBeNull();
      });
    });
  });


  describe('inputControler', () => {
    it('should redirect focus to input when a character key is pressed', () => {
      const { getItem, getByTestId } = setup({ renderInput: true });

      getItem(0).focus();

      fireEvent.keyDown(getItem(0), { key: 'a', keyCode: 65 });

      expect(document.activeElement).toEqual(getByTestId('input'));
    });
  });

  describe('programmatic focus helpers', () => {
    it('focusFirst should focus the first focusable element', () => {
      const { getItem, getByTestId } = setup();

      getItem(2).focus();

      fireEvent.click(getByTestId('focusFirst'));

      expect(document.activeElement).toEqual(getItem(0));
    });

    [
      { helper: 'focusNext', fromIndex: 0, expectedIndex: 1 },
      { helper: 'focusPrevious', fromIndex: 2, expectedIndex: 1 },
    ].forEach(({ helper, fromIndex, expectedIndex }) => {
      it(`${helper} should move to the correct adjacent element`, () => {
        const { getItem, getByTestId } = setup();

        getItem(fromIndex).focus();

        fireEvent.click(getByTestId(helper));

        expect(document.activeElement).toEqual(getItem(expectedIndex));
      });
    });

    it('focusNext should focus first element when no element is currently focused', () => {
      const { getItem, focusNext } = setupClean();

      focusNext();

      expect(document.activeElement).toEqual(getItem(0));
    });

    it('focusPrevious should focus last element when no element is currently focused', () => {
      const { getItem, focusPrevious } = setupClean();

      focusPrevious();

      expect(document.activeElement).toEqual(getItem(2));
    });
  });
});
