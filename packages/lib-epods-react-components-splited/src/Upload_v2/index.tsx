import React from 'react';
import View from './view';
import { withPermissions } from '../hoc/withPermissions';

const EpoUpload = (props: any) => {
	return <View {...props} />;
};

export const FileUpload = withPermissions(EpoUpload);
