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
			console.log("ArrowDownPreventDisabled :: ", length, '[' + config.itemFlag + '="' + newPosition + '"]', parent)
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


		if (config.nextAndPrevious) {	
			if (e.keyCode == 37) {
				e.preventDefault();
				ArrowUpPreventDisabled(dataKey)
			}
	
			if (e.keyCode == 39) {
				e.preventDefault();
				ArrowDownPreventDisabled(dataKey)
			}

			/* if (config.nested.index && config.nested.parent) {
				parent = findParent(e.target, 0, config.nested.parent);
				if (e.keyCode === ARROW_UP) {
					console.log("ARROW_UP", e)
					e.preventDefault();
					ArrowUpPreventDisabled(config.nested.index)
				}
				if (e.keyCode === ARROW_DOWN) {
					console.log("ARROW_DOWN", e)
					e.preventDefault();
					ArrowDownPreventDisabled(config.nested.index)
				}
			} */
		}

		if (config.quickNextAndPrevious) {	
			if (e.keyCode == 37) {
				e.preventDefault();
				focusPrevious();
			}
	
			if (e.keyCode == 39) {
				e.preventDefault();
				focusNext();
			}
		}

		if (config.listManagement) {
	
			if (e.keyCode === HOME) {
				e.preventDefault();
				HomePreventDisabled(dataKey)
			}
			if (e.keyCode === END) {
				e.preventDefault();
				EndPreventDisabled(dataKey)
			}
			if (e.keyCode === ARROW_UP) {
				console.log("ARROW_UP", e)
				e.preventDefault();
				ArrowUpPreventDisabled(dataKey)
			}
			if (e.keyCode === ARROW_DOWN) {
				e.preventDefault();
				ArrowDownPreventDisabled(dataKey)
			}
		}

		if (_inputRef && config.inputControler) {
			if ((e.keyCode >= 48 && e.keyCode <= 90)       // characters and numbers
				|| (e.keyCode >= 96 && e.keyCode <= 105)   // numpad
				|| (e.keyCode >= 186 && e.keyCode <= 222)  // symbols
				|| config.xaxisarrows && e.keyCode == 37
				|| config.xaxisarrows && e.keyCode == 39) {   // arrows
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