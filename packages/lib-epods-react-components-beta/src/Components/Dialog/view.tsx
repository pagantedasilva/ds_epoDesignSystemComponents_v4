import React from 'react';
import { Modal } from 'baseui/modal';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';
import { IDummyProps } from './types';
import { DialogChildren } from './children';
import { overrides } from './overrides';

type EpoType = IDummyProps & withPermissionsProps;
export const View = (props: EpoType) => {
	const DialogComponent = () => {
		return (
				<Modal
					{...props}
					overrides={overrides(props)}
				>
					<DialogChildren {...props} />
				</Modal>
		);
	};
	return (<DialogComponent />);
};
