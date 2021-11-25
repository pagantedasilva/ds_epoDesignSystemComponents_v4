import React from 'react';
import { ISmartProps, KIND as IKind } from './types';
import { NotificationFooter, View } from './view';

import { Client as Styletron } from 'styletron-engine-atomic';
import { Provider as StyletronProvider } from 'styletron-react';
import { Theme, BaseProvider } from '../../Themes';

export type NotificationProps = ISmartProps;
export type KIND = IKind;

export const Notification = React.forwardRef((props: ISmartProps, ref: any) => {
	return <View {...props} ref={ref} />;
});

export { NotificationFooter };

export const TestNotification = (props: any) => {
	const engine = new Styletron({ prefix: 'root-' });

	return (
		<StyletronProvider value={engine}>
			<BaseProvider theme={Theme}>
				<Notification {...props} />
			</BaseProvider>
		</StyletronProvider>
	);
};
