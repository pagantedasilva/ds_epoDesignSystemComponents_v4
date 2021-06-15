import React from 'react';
import { StatefulMenu, NestedMenus } from 'baseui/menu';
import { mergeOverrides, useStyletron } from "baseui";
import { IDummyProps, TItem } from "./types";
import { MIcon } from '../Icon';
import { Button } from '../Button';

import { overrides } from './overrides';
import { COLOR_OPTIONS } from "./styles";

function useOutsideTrigger(ref: any, callBackWhenOutsideClickHappen: (item: boolean) => void) {
	React.useEffect(() => {
		/**
		 * Triggers if clicked on outside of element
		 */
		function handleClickOutside(event: MouseEvent) {
			if (ref.current && !ref.current.contains(event.target)) {
				callBackWhenOutsideClickHappen(false);
			}
		}

		function handleCloseList(event: KeyboardEvent) {
			if (event.key === 'Escape') {
				callBackWhenOutsideClickHappen(false);
			}
		}

		// Bind the event listener
		document.addEventListener("mousedown", handleClickOutside);
		document.addEventListener("keydown", handleCloseList, false);
		return () => {
			// Unbind the event listener on clean up
			document.removeEventListener("mousedown", handleClickOutside);
			document.addEventListener("keydown", handleCloseList, false);
		};
	}, [ref]);
}

export const View = (props: IDummyProps) => {
	const {
		items = [],
		onItemSelect,
		styleListContainer = {},
		overrides: clientOverrides,
		icon = "create",
		theme = "primary",
		disabled = false,
		multiselect,
		...rest
	} = props;

	const color = COLOR_OPTIONS[theme];
	const [isOpen, setIsOpen] = React.useState(false);
	const ref = React.useRef();
	// useOutsideTrigger(ref, setIsOpen);

	return (
		<>
			<Button
				theme={theme}
				disabled={disabled}
				size="large"
				className="mb-s"
				startEnhancer={() =>
					<>
						<MIcon icon={icon}
									 size="var(--epods--icon-size-small)"
									 color={color} />
						<MIcon icon="keyboard_arrow_down"
									 size="var(--epods--icon-size-small)"
									 color={color}/>
					</>
				}
				onClick={() => setIsOpen(!isOpen)}
			>
				{props.children}
			</Button>
			{isOpen && <NestedMenus>
				<StatefulMenu
					items={items}
					onItemSelect={(item) => {
						if (!multiselect) {
							setIsOpen(false);
						}
						onItemSelect(item);
					}}
					// @ts-ignore
					overrides={mergeOverrides(overrides(props, ref), clientOverrides)}
					{...rest} />
			</NestedMenus>}
		</>
	);
};
