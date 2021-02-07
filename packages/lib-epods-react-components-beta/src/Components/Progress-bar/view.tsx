import React from 'react';
import { ProgressBar as ProgressBarBW } from 'baseui/progress-bar';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';
import { IDummyProps } from './types';
import { overrides as customOverrides } from './overrides';

type EpoType = IDummyProps & withPermissionsProps;

export const View = (props: EpoType) => {
	const { overrides, ...rest } = props;

	const ProgressBarComponent = () => {
		return (
				<ProgressBarBW
					{...rest}
					overrides={customOverrides(props) as any}
				/>
		);
	};

	return (<ProgressBarComponent />);
};
