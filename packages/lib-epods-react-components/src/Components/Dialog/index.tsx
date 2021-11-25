import React from 'react';
import { ISmartProps, KIND as _KIND, ROLE as _ROLE, CLOSE_SOURCE as _CLOSE_SOURCE } from './types';
import { View } from './view';

import { Client as Styletron } from 'styletron-engine-atomic';
import { Provider as StyletronProvider } from 'styletron-react';
import { Theme, BaseProvider } from '../../Themes';

export type KIND = _KIND;
export type ROLE = _ROLE;
export type CLOSE_SOURCE = _CLOSE_SOURCE;
export type DialogProps = ISmartProps;

export const Dialog = React.forwardRef((props: ISmartProps, ref: any) => {
	return <View {...props} ref={ref} />;
});

export { DialogFooter } from './view';

export const TestDialog = (props: any) => {
	const engine = new Styletron({ prefix: 'root-' });

	return (
		<StyletronProvider value={engine}>
			<BaseProvider theme={Theme}>
				<Dialog {...props} />
			</BaseProvider>
		</StyletronProvider>
	);
};
