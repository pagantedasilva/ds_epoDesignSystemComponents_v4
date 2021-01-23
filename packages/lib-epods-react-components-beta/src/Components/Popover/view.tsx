/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable jsx-a11y/no-static-element-interactions */
import React, { useEffect, useRef, useState } from 'react';
import './styles.scss';
import './styles-theme.scss';
import { Popover } from 'baseui/popover';
import { BaseProvider } from 'baseui';
import { IDummyProps } from './types';
import { PopoverOverrides } from './overrides';
import { Theme } from '../../Themes/epo/themeProvider/ThemeProvider';

type EpoType = IDummyProps;

export const View = (props: EpoType) => {
	// const [isOpen, setOpen] = useState(false);

	// function popoverIsOpen() {
	// 	return isOpen;
	// }

	// function onclickButton(event: any) {
	// 	event.preventDefault();
	// 	setOpen(true);
	// }

	// useEffect(() => {
	// 	setOpen(props.isOpen);
	// }, [props.isOpen]);

	return (
		<BaseProvider theme={Theme}>
			<Popover
				{...props}
				// isOpen={isOpen}
				// onClickOutside={() => setOpen(false)}
				// onEsc={() => setOpen(false)}
				overrides={PopoverOverrides(props)}
			>
				{/* {props.rightClick ? (
					<span
						onContextMenu={event => {
							event.preventDefault();
							setOpen(true);
						}}
					>
						{props.children}
					</span>
				) : (
					<span>
						<span onClick={event => onclickButton(event)}>{props.children}</span>
					</span>
				)} */}
				<span>{props.children}</span>
			</Popover>
		</BaseProvider>
	);
};
