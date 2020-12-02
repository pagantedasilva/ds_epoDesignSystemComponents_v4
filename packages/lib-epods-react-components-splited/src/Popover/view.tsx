/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable jsx-a11y/no-static-element-interactions */
import React, { useEffect, useRef, useState } from 'react';
import './styles.scss';
import './styles-theme.scss';
import { Popover } from 'baseui/popover';
import { Theme } from '../themes/epo';
import { BaseProvider } from 'baseui';
import { IDummyProps } from './types';

type EpoType = IDummyProps;

const View = (props: EpoType) => {
	const [isOpen, setOpen] = useState(false);

	function popoverIsOpen() {
		return isOpen;
	}

	function onclickButton(event: any) {
		event.preventDefault();
		setOpen(true);
	}

	useEffect(() => {
		setOpen(props.isOpen);
	}, [props.isOpen]);

	return (
		<BaseProvider theme={Theme}>
			<Popover
				{...props}
				isOpen={isOpen}
				onClickOutside={() => setOpen(false)}
				onEsc={() => setOpen(false)}
				overrides={{
					Inner: {
						style: () => {
							return {
								backgroundColor:
									props.theme == 'tooltip' ? 'var(--epods--color-tag-default)' : undefined,
							};
						},
					},
					Body: {
						style: () => {
							return {
								zIndex: 99,
							};
						},
					},
				}}
			>
				{props.rightClick ? (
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
				)}
			</Popover>
		</BaseProvider>
	);
};

export default View;
