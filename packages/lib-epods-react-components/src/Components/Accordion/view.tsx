import React from 'react';
import { Accordion } from 'baseui/accordion';
import { IDummyProps } from './types';
import { FocusManager, ArrowDirection } from '../../Lib/FocusManager';

export const View = React.forwardRef((props: IDummyProps, ref: any) => {
	const { children, ...rest } = props;
	return (
		<Accordion {...rest} ref={ref}>
			<FocusManager direction={ArrowDirection.UpDown} whitelistSelector={"[data-epo='epo-panel']"}>
				{children}
			</FocusManager>
		</Accordion>
	);
});
