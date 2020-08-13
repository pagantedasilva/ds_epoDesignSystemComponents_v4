import React from 'react';
import { Modal } from 'baseui/modal';
import { BaseProvider } from 'baseui';
import { Provider as StyletronProvider } from 'styletron-react';
import { Theme } from '../../themes/epo/index';
import { Button } from '../button';
import { Icon as EpoIcon } from '../icon';
import { withPermissionsProps } from '../../hoc';
import { IDummyProps } from './types';
import { DialogChildren } from './children';

type EpoType = IDummyProps & withPermissionsProps;
const View = (props: EpoType) => {
	const { allowed, displayMode, denied, ...rest } = props;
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
