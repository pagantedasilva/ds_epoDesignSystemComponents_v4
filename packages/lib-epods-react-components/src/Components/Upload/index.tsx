import React, { forwardRef } from 'react';
import { ISmartProps } from './types';
import { View } from './view';

import { Client as Styletron } from 'styletron-engine-atomic';
import { Provider as StyletronProvider } from 'styletron-react';
import { Theme, BaseProvider } from '../../Themes';

export type FileUploadProps = ISmartProps;
export const FileUpload = React.forwardRef((props: FileUploadProps, ref: any) => {
	return <View {...props} rootref={ref} />;
});

export const TestFileUpload = (props: any) => {
	const engine = new Styletron({ prefix: 'root-' });

	return (
		<StyletronProvider value={engine}>
			<BaseProvider theme={Theme}>
				<View {...props} />
			</BaseProvider>
		</StyletronProvider>
	);
};
