import React, { useState } from 'react';

export const useSimpleFocusManager = (customConfig = {}) => {
	const parentRef = React.useRef<any>(null);
	const inputRef = React.useRef<any>(null); // deafult value: {current: null} (?)

	const config = {
		...{
			xaxisarrows: true,
			nextAndPrevious: false,
			listManagement: true,
			inputControler: true,
			quickNextAndPrevious: false,
			nested: {index: null, parent: null},
			itemFlag: "data-kb-key"
		}, ...customConfig
	}
	//const [config, setConfig] = useState<{xaxisarrows: boolean }>({...defaultConfig, ...customConfig});

	const findParent: any = (target: any, loop: number, customParentRef = null) => {
		const limitParents = 3;
		const _parentRef = customParentRef || parentRef
		if (loop <= limitParents) {
			if (_parentRef.current) {
				return _parentRef.current;
			} else {
				return findParent(_parentRef.current, loop + 1);
			}
		}
		return null;
	};

	const preventAndAct = (e, action) => {
		e.preventDefault();
		action();
	};

	const handleKeyDown = (e: any, dataKey: number = 0, length = 0, optionalInputRef = null) => {
		const _inputRef: any = optionalInputRef || inputRef.current


		let parent = findParent(e.target, 0);

		const ArrowUpPreventDisabled = (dataKey) => {
			const newPosition = dataKey == 0 ? length - 1 : +dataKey - 1;
			const focussableElements = '[' + config.itemFlag + '="' + newPosition + '"]';
			if (parent.querySelector(focussableElements).hasAttribute('disabled')) {
				ArrowUpPreventDisabled(dataKey - 1)
			} else {
				parent.querySelector(focussableElements).focus();
			}
		}

		const ArrowDownPreventDisabled = (dataKey) => {
			const newPosition = (+dataKey + 1) % length;
			const focussableElements = '[' + config.itemFlag + '="' + newPosition + '"]';
			if (parent.querySelector(focussableElements).hasAttribute('disabled')) {
				ArrowDownPreventDisabled(dataKey + 1)
			} else {
				parent.querySelector(focussableElements).focus();
			}
		}

		const HomePreventDisabled = (dataKey, newPosition = 0) => {
			const focussableElements = '[' + config.itemFlag + '="' + newPosition + '"]';
			if (parent.querySelector(focussableElements).hasAttribute('disabled')) {
				HomePreventDisabled(dataKey, newPosition + 1)
			} else {
				parent.querySelector(focussableElements).focus();
			}
		}

		const EndPreventDisabled = (dataKey, newPosition = length - 1) => {
			const focussableElements = '[' + config.itemFlag + '="' + newPosition + '"]';
			if (parent.querySelector(focussableElements).hasAttribute('disabled')) {
				EndPreventDisabled(dataKey, newPosition - 1)
			} else {
				parent.querySelector(focussableElements).focus();
			}
		}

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


		if (config.nextAndPrevious) {	
			if (e.keyCode == ARROW_LEFT) {
				preventAndAct(e, ArrowUpPreventDisabled(dataKey));
			}
	
			if (e.keyCode == ARROW_RIGHT) {
				preventAndAct(e, ArrowDownPreventDisabled(dataKey));
			}
		}

		if (config.quickNextAndPrevious) {	
			if (e.keyCode == ARROW_LEFT) {
				preventAndAct(e, focusPrevious());
			}
	
			if (e.keyCode == ARROW_RIGHT) {
				preventAndAct(e, focusNext());
			}
		}

		if (config.listManagement) {
	
			if (e.keyCode === HOME) {
				preventAndAct(e, HomePreventDisabled(dataKey));
			}
			if (e.keyCode === END) {
				preventAndAct(e, EndPreventDisabled(dataKey));
			}
			if (e.keyCode === ARROW_UP) {
				preventAndAct(e, ArrowUpPreventDisabled(dataKey));
			}
			if (e.keyCode === ARROW_DOWN) {
				preventAndAct(e, ArrowDownPreventDisabled(dataKey));
			}
		}

		if (_inputRef && config.inputControler) {
			if ((e.keyCode >= CHARS_0 && e.keyCode <= CHARS_Z)       // characters and numbers
				|| (e.keyCode >= NUMPAD_0 && e.keyCode <= NUMPAD_9)   // numpad
				|| (e.keyCode >= SYMBOL_0 && e.keyCode <= SYMBOL_N)  // symbols
				|| config.xaxisarrows && e.keyCode == ARROW_LEFT
				|| config.xaxisarrows && e.keyCode == ARROW_RIGHT) {  
				_inputRef.focus();
				return;
			}
		}
	};

	const focusFirst = () => {
		const focusableSelectors = 'button:not([disabled]), [href]:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"]:not([disabled]))';
		if (parentRef.current) {
			const focusableElements = parentRef.current.querySelectorAll(focusableSelectors);
			if (focusableElements.length) {
				focusableElements[0].focus();
			}
		}
	}

	const focusNext = () => {
		const focusableSelectors = 'button:not([disabled]), [href]:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"]:not([disabled]))';
		if (parentRef.current) {
			const focusableElements: any[] = Array.from(parentRef.current.querySelectorAll(focusableSelectors));
			const currentIndex = focusableElements.findIndex(element => element === document.activeElement);

			if (currentIndex !== -1 && currentIndex < focusableElements.length - 1) {
				focusableElements[currentIndex + 1].focus();
			} else if (currentIndex === -1 && focusableElements.length > 0) {
				focusableElements[0].focus();
			}
		}
	}


	const focusPrevious = () => {
		const focusableSelectors = 'button:not([disabled]), [href]:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"]:not([disabled]))';
		if (parentRef.current) {
			const focusableElements: any[] = Array.from(parentRef.current.querySelectorAll(focusableSelectors));
			const currentIndex = focusableElements.findIndex(element => element === document.activeElement);
			if (currentIndex > 0) {
				focusableElements[currentIndex - 1].focus();
			} else if (currentIndex === -1 && focusableElements.length > 0) {
				focusableElements[focusableElements.length - 1].focus();
			}
		}
	}

	const setupParent = (stopPropagation = false) => {
		return {
			ref: parentRef,
			/* onKeyDown: (e) => {
				if (e.keyCode == 37) {
					e.preventDefault();
					focusPrevious()
				}
		
				if (e.keyCode == 39) {
					e.preventDefault();
					focusNext()
				}
			} */
		}
	}

	const itemFlag = 'data-kb-key'

	return { handleKeyDown, focusFirst, focusNext, focusPrevious, setupParent, itemFlag, parentRef, inputRef }
}