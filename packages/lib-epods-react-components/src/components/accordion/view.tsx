import React from 'react';
import { ThemeProvider } from 'baseui';
import { Provider as StyletronProvider } from 'styletron-react';
import { Theme } from '../../themes/epo/index';
import { Icon } from '../icon/index';
import { Accordion } from 'baseui/accordion';
import { IDummyProps } from './types';
import { withPermissionsProps } from '../../hoc';

type EpoAType = IDummyProps & withPermissionsProps;

export const View = (props: EpoAType) => {
	return <Accordion {...props} />;
};
