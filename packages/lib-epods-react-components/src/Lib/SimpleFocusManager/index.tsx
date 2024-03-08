import React from 'react';

export const useSimpleFocusManager = () => {
	const parentRef = React.useRef<any>(null);
	const inputRef = React.useRef<any>(null); // deafult value: {current: null} (?)

	const handleKeyDown = (e: any, dataKey: number, length, optionalInputRef = null) => {
		const _inputRef: any = optionalInputRef || inputRef.current

		const findParent: any = (target: any, loop: number) => {
			const limitParents = 3;
			if (loop <= limitParents) {
				if (parentRef.current) {
					return parentRef.current;
				} else {
					return findParent(parentRef.current, loop + 1);
				}
			}
			return null;
		};

		let parent = findParent(e.target, 0);

		const HOME = 36;
		const END = 35;
		const ARROW_UP = 38;
		const ARROW_DOWN = 40;

		if (e.keyCode === HOME) {
			e.preventDefault();
			const newPosition = 0;
			const focussableElements = '[data-kb-key="' + newPosition + '"]';
			parent.querySelector(focussableElements).focus();
		}
		if (e.keyCode === END) {
			e.preventDefault();
			const newPosition = length - 1;
			const focussableElements = '[data-kb-key="' + newPosition + '"]';
			parent.querySelector(focussableElements).focus();
		}
		if (e.keyCode === ARROW_UP) {
			e.preventDefault();
			const newPosition = dataKey == 0 ? length - 1 : +dataKey - 1;
			const focussableElements = '[data-kb-key="' + newPosition + '"]';
			parent.querySelector(focussableElements).focus();
		}
		if (e.keyCode === ARROW_DOWN) {
			e.preventDefault();
			const newPosition = (+dataKey + 1) % length;
			const focussableElements = '[data-kb-key="' + newPosition + '"]';
			parent.querySelector(focussableElements).focus();
		}

		if (_inputRef) {
			if ((e.keyCode >= 48 && e.keyCode <= 90)       // characters and numbers
				|| (e.keyCode >= 96 && e.keyCode <= 105)   // numpad
				|| (e.keyCode >= 186 && e.keyCode <= 222)  // symbols
				|| e.keyCode == 37 || e.keyCode == 39) {   // arrows
				_inputRef.focus();
				return;
			}
		}
	};
	
	const focusFirst = () => {
		const focusableSelectors = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
		if (parentRef.current) {
			const focusableElements = parentRef.current.querySelectorAll(focusableSelectors);
			if (focusableElements.length) {
				focusableElements[0].focus();
			}
		}
	}

	return { handleKeyDown, focusFirst, parentRef, inputRef }
}