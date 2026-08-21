import React from 'react';

export const useSimpleFocusManager = (customConfig = {}) => {
	const parentRef = React.useRef<any>(null);
	const inputRef = React.useRef<any>(null); // deafult value: {current: null} (?)

	/**
	 * Constants
	 */
	const MAX_PARENT_LIMIT = 3;

	const HOME = 36;
	const END = 35;
	const ARROW_UP = 38;
	const ARROW_DOWN = 40;
	const ARROW_LEFT = 37;
	const ARROW_RIGHT = 39;
	const NUMPAD_0 = 96;
	const NUMPAD_9 = 105;
	const CHARS_0 = 48;
	const CHARS_Z = 90;
	const SYMBOL_0 = 186;
	const SYMBOL_N = 222;
	const BACKSPACE = 8;
	const DELETE = 46;
	const DEFAULT_ITEM_FLAG = 'data-kb-key'

	/**
	 * Config
	 */
	const config = {
		...{
			xaxisarrows: true,
			nextAndPrevious: false,
			listManagement: true,
			inputControler: true,
			quickNextAndPrevious: false,
			quickNextAndPreviousVertical: false,
			nested: { index: null, parent: null },
			itemFlag: "data-kb-key"
		}, ...customConfig
	}

	/**
	 * Utilties
	 */
	// TODO: review / refactor target argument
	const findParentRecursively: any = (target: any, loop: number, customParentRef = null) => {
		const _parentRef = customParentRef || parentRef
		if (loop > MAX_PARENT_LIMIT) {
			return null;
		}
		if (_parentRef.current) {
			return _parentRef.current;
		}
		return findParentRecursively(_parentRef.current, loop + 1);
	};

	const preventAndAct = (e, action) => {
		e.preventDefault();
		action();
	};


	/**
	 * Hook actions
	 */
	const handleKeyDown = (e: any, itemPosition: number = 0, length = 0, optionalInputRef = null) => {
		const _inputRef: any = optionalInputRef || inputRef.current

		const parent = findParentRecursively(e.target, 0);

		/**
		 * Utilities
		 */
		const getElementToFocus = (newPosition) => {
			return parent.querySelector('[' + config.itemFlag + '="' + newPosition + '"]');
		}

		const isDisabled = (element) => element.hasAttribute("disabled");

		/**
		 * Recursive methods for focus navigation
		 */
		const ArrowUpKeyPress = (itemPosition) => {
			const newPosition = itemPosition == 0 ? length - 1 : +itemPosition - 1;
			const elementToFocus = getElementToFocus(newPosition);
			isDisabled(elementToFocus)
				? ArrowUpKeyPress(itemPosition - 1)
				: elementToFocus.focus();
		}

		const ArrowDownKeyPress = (itemPosition) => {
			const newPosition = (+itemPosition + 1) % length;
			const elementToFocus = getElementToFocus(newPosition);
			isDisabled(elementToFocus)
				? ArrowDownKeyPress(itemPosition + 1)
				: elementToFocus.focus();
		}

		const HomeKeyPress = (itemPosition, newPosition = 0) => {
			const elementToFocus = getElementToFocus(newPosition);
			isDisabled(elementToFocus)
				? HomeKeyPress(itemPosition, newPosition + 1)
				: elementToFocus.focus();
		}

		const EndKeyPress = (itemPosition, newPosition = length - 1) => {
			const elementToFocus = getElementToFocus(newPosition);
			isDisabled(elementToFocus)
				? EndKeyPress(itemPosition, newPosition - 1)
				: elementToFocus.focus();
		}

		/**
		 * Key interactions
		 */
		if (config.nextAndPrevious) {
			switch (e.keyCode) {
				case ARROW_LEFT:
					preventAndAct(e, () => (ArrowUpKeyPress(itemPosition)));
					break;
				case ARROW_RIGHT:
					preventAndAct(e, () => (ArrowDownKeyPress(itemPosition)));
					break;
				default:
					break;
			}
		}

		if (config.quickNextAndPrevious) {
			switch (e.keyCode) {
				case ARROW_LEFT:
					preventAndAct(e, () => (focusPrevious()));
					break;
				case ARROW_RIGHT:
					preventAndAct(e, () => (focusNext()));
					break;
				default:
					break;
			}
		}

		if (config.quickNextAndPreviousVertical) {
			switch (e.keyCode) {
				case ARROW_UP:
					preventAndAct(e, () => (focusPrevious()));
					break;
				case ARROW_DOWN:
					preventAndAct(e, () => (focusNext()));
					break;
				default:
					break;
			}
		}

		if (config.listManagement) {
			switch (e.keyCode) {
				case HOME:
					preventAndAct(e, () => (HomeKeyPress(itemPosition)));
					break;
				case END:
					preventAndAct(e, () => (EndKeyPress(itemPosition)));
					break;
				case ARROW_UP:
					preventAndAct(e, () => (ArrowUpKeyPress(itemPosition)));
					break;
				case ARROW_DOWN:
					preventAndAct(e, () => (ArrowDownKeyPress(itemPosition)));
					break;
				default:
					break;
			}
		}

		/**
		 * HOW TO TEST:
		 * - http://localhost:xxxxx/?path=/story/utils-simplefocusmanager-experimental-search-list--search-list
		 * - when the focus is on a list item, when typing, the focus goes back to the input
		 */
		const keyCodeRanges = {
			charactersAndNumbers: [CHARS_0, CHARS_Z],   // A-Z and 0-9 (characters & numbers)
			numpad: [NUMPAD_0, NUMPAD_9],               // Numpad 0-9 (numpad)
			symbols: [SYMBOL_0, SYMBOL_N],              // ;=,-./` and '[...] (symbols)
		};

		// Check if number is within specified range
		const isWithinRange = (code, range) => code >= range[0] && code <= range[1];

		// Check if the key press is in one of the allowed key code ranges or if the x-axis arrows are used
		const isAllowedKey = isWithinRange(e.keyCode, keyCodeRanges.charactersAndNumbers) ||
			isWithinRange(e.keyCode, keyCodeRanges.numpad) ||
			isWithinRange(e.keyCode, keyCodeRanges.symbols) ||
			e.keyCode === BACKSPACE ||
			(config.xaxisarrows && (e.keyCode === ARROW_LEFT || e.keyCode === ARROW_RIGHT));

		if (_inputRef && config.inputControler && isAllowedKey) {
			_inputRef.focus();
			return;
		}
	};

	/**
	 * Other Utilities
	 */
	const getFocusableElements = (referencedItem) => {
		const FOCUSABLE_SELECTORS = 'button:not([disabled]), [href]:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"]):not([disabled])';
		return referencedItem.current.querySelectorAll(FOCUSABLE_SELECTORS)
	}

	const getCurrentFocusedElement = (referencedItem) => {
		const focusableElements: any[] = Array.from(getFocusableElements(referencedItem));
		return {
			focusableElements: focusableElements,
			currentIndex: focusableElements.findIndex(element => element === document.activeElement)
		}
	}

	/**
	 * Other Hook actions
	 */
	const focusFirst = () => {
		if (parentRef.current) {
			const focusableElements = getFocusableElements(parentRef);
			if (focusableElements.length) {
				focusableElements[0].focus();
			}
		}
	}

	const focusNext = () => {
		if (parentRef.current) {
			const { focusableElements, currentIndex } = getCurrentFocusedElement(parentRef);

			if (currentIndex !== -1 && currentIndex < focusableElements.length - 1) {
				focusableElements[currentIndex + 1].focus();
			} else if (currentIndex === -1 && focusableElements.length > 0) {
				focusableElements[0].focus();
			}
		}
	}

	const focusPrevious = () => {
		if (parentRef.current) {
			const { focusableElements, currentIndex } = getCurrentFocusedElement(parentRef);

			if (currentIndex > 0) {
				focusableElements[currentIndex - 1].focus();
			} else if (currentIndex === -1 && focusableElements.length > 0) {
				focusableElements[focusableElements.length - 1].focus();
			}
		}
	}

	const setupParent = () => {
		return {
			ref: parentRef,
		}
	}

	const itemFlag = DEFAULT_ITEM_FLAG

	return { handleKeyDown, focusFirst, focusNext, focusPrevious, setupParent, itemFlag, parentRef, inputRef }
}