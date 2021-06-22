import React from 'react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';
import { BaseProvider } from '../../Themes/';
import { Theme } from '../../Themes/themeProvider/ThemeProvider';
import { ISmartProps } from './types';
import { EpoShell } from './view';
import './styles.scss';

export type ShellProps = ISmartProps;
const engine = new Styletron({ prefix: 'epo_' });

export const Shell = (props: ISmartProps) => {
	return (
		<StyletronProvider value={engine}>
			<BaseProvider theme={Theme}>
				<EpoShell {...props} />
			</BaseProvider>
		</StyletronProvider>
	);
};
