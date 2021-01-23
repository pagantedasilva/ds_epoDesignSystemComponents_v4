import React from 'react';
import { Modal } from 'baseui/modal';
import { BaseProvider } from 'baseui';
import { Provider as StyletronProvider } from 'styletron-react';
import { Theme } from '../../Themes/epo/themeProvider/ThemeProvider';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';
import { IDummyProps } from './types';
import { DialogChildren } from './children';

type EpoType = IDummyProps & withPermissionsProps;
const View = (props: EpoType) => {
	const DialogComponent = () => {
		return (
			<BaseProvider theme={Theme}>
				<Modal
					{...props}
					overrides={{
						Root: {
							style: {
								zIndex: 2,
							},
						},
						Close: {
							style: () => {
								return {
									display: 'none',
								};
							},
						},
					}}
				>
					<DialogChildren {...props} />
				</Modal>
			</BaseProvider>
		);
	};
	return (
		<>
			{props.engine ? (
				<StyletronProvider value={props.engine}>
					<DialogComponent />
				</StyletronProvider>
			) : (
				<DialogComponent />
			)}
		</>
	);
};
export default View;
