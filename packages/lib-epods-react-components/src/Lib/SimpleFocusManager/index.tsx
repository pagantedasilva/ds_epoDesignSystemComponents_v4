import React from 'react';

export const useSimpleFocusManager = () => {
	const parentRef = React.useRef<any>(null);
	
	const handleKeyDown = (e: any, dataKey: number, length) => {

		const findButtonGroup: any = (target: any, loop: number) => {
			const limitParents = 3;
			if (loop <= limitParents) {
				if (parentRef.current) {
					return parentRef.current;
				} else {
					return findButtonGroup(parentRef.current, loop + 1);
				}
			}
			return null;
		};

		let parent = findButtonGroup(e.target, 0);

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
	};

	return {handleKeyDown, parentRef}
}