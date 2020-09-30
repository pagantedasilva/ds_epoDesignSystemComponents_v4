import React, { useEffect, useRef, useState } from 'react';
import './styles.scss';
import './styles-theme.scss';
import { Popover } from 'baseui/popover';
import { Theme } from 'themes/epo';
import { BaseProvider } from 'baseui';

const View = (props: any) => {
	const [isOpen, setOpen] = useState(false);

	useEffect(() => {
		setOpen(props.isOpen);
	}, [props.isOpen]);

	return (
		<BaseProvider theme={Theme}>
			<Popover {...props} isOpen={isOpen} onClickOutside={() => setOpen(false)} onEsc={() => setOpen(false)}>
				<span
					onContextMenu={event => {
						event.preventDefault();
						setOpen(true);
					}}
				>
					{props.children}
				</span>
			</Popover>
		</BaseProvider>
	);
};

export default View;
