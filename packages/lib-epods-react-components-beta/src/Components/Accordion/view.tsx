import React from 'react';
import { ThemeProvider } from 'baseui';
import { Provider as StyletronProvider } from 'styletron-react';
import { Theme } from '../../Themes/epo/themeProvider/ThemeProvider';
import { Accordion } from 'baseui/accordion';
import { IDummyProps } from './types';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';

type EpoAType = IDummyProps & withPermissionsProps;

export const View = (props: EpoAType) => {
	return <Accordion {...props} />;
};
