import React from 'react';
import { StatelessAccordion, StatelessAccordionProps } from 'baseui/accordion';
import { IDummyProps } from './types';

export const StatelessView = React.forwardRef((props: IDummyProps & StatelessAccordionProps, ref: any) => {
	const { children, accordion = false, ...rest } = props;

	const handleKeyDown = (e: KeyboardEvent, dataKey: number) => {
		if (props.disabled) {
			return;
		}

		const findButtonGroup = (target, loop: number) => {
			const limitParents = 3;
			if (loop <= limitParents) {
				if (target.parentElement.getAttribute('data-epo') == `epo-accordion`) {
					return target.parentElement;
				} else {
					return findButtonGroup(target.parentElement, loop + 1);
				}
			}
			return null;
		};

		let parent = findButtonGroup(e.target, 0);

		const HOME = 'Home';
		const END = 'End';
		const ARROW_UP = 'ArrowUp';
		const ARROW_DOWN = 'ArrowDown';

		const _children: any = children;

		if (e.code === HOME) {
			e.stopPropagation();
			const newPosition = 0;
			const focussableElements = '[data-key="' + newPosition + '"] [data-subcomponent="panel-header"]';
			parent.querySelector(focussableElements).focus();
		}
		if (e.code === END) {
			e.stopPropagation();
			const newPosition = _children?.length - 1;
			const focussableElements = '[data-key="' + newPosition + '"] [data-subcomponent="panel-header"]';
			parent.querySelector(focussableElements).focus();
		}
		if (e.code === ARROW_UP) {
			e.stopPropagation();
			const newPosition = dataKey == 0 ? _children?.length - 1 : +dataKey - 1;
			const focussableElements = '[data-key="' + newPosition + '"] [data-subcomponent="panel-header"]';
			parent.querySelector(focussableElements).focus();
		}
		if (e.code === ARROW_DOWN) {
			e.stopPropagation();
			const newPosition = (+dataKey + 1) % _children?.length;
			const focussableElements = '[data-key="' + newPosition + '"] [data-subcomponent="panel-header"]';
			parent.querySelector(focussableElements).focus();
		}
	};

	const getItems = () => {
		return React.Children.map(children, (child: any, index) => {
			if (!child) return;

			const itemRef = React.createRef();

			// If there is no key provided use the panel order as a default key
			const key = child.key || String(index);

			const props = {
				key,
				ref: itemRef,
				'data-key': index,
				onKeyDown: (e) => handleKeyDown(e, index),
				...child.props,
			};
			return React.cloneElement(child, props);
		});
	};

	return (
		<div ref={ref} data-epo="epo-accordion">
			<StatelessAccordion {...rest}>{getItems()}</StatelessAccordion>
		</div>
	);
});
