import React from 'react';
import { Modal } from 'baseui/modal';
import { BaseProvider } from 'baseui';
import { Theme } from '../../Themes/epo/themeProvider/ThemeProvider';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';
import { IDummyProps } from './types';
import { DialogChildren } from './children';
import { overrides } from './overrides';

type EpoType = IDummyProps & withPermissionsProps;
export const View = (props: EpoType) => {
	const DialogComponent = () => {
		return (
			<BaseProvider theme={Theme}>
				<Modal
					{...props}
					overrides={overrides}
				>
					<DialogChildren {...props} />
				</Modal>
			</BaseProvider>
		);
	};
	return (<DialogComponent />);
};
