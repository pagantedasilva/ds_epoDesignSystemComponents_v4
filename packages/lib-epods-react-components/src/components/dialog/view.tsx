import React from 'react';
import { Modal } from 'baseui/modal';
import { ThemeProvider } from 'baseui';
import { Provider as StyletronProvider } from 'styletron-react';
import { Theme } from '../../themes/epo/index';
import { Button } from '../button';
import { Icon as EpoIcon } from '../icon';
import { withPermissionsProps } from '../../hoc';
import { IDummyProps } from './types';

type EpoType = IDummyProps & withPermissionsProps;
const View = (props: EpoType) => {
	const { allowed, displayMode, denied, ...rest } = props;
	const DialogComponent = () => {
		return (
			<ThemeProvider theme={Theme}>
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
					{/* <ModalHeader> */}
					<div style={{ padding: 'var(--epods--space-inset-m)' }}>
						<h3
							style={{
								fontWeight: 'normal',
								fontFamily: 'var(--epods--font-secondary)',
								display: 'flex',
								alignItems: 'center',
								marginTop: '0',
								marginBottom: '0',
							}}
						>
							{props.icon && <EpoIcon icon={props.icon} for="dialog" />}
							{props.header}
						</h3>
					</div>
					{/* </ModalHeader> */}
					<div style={{ padding: '0 var(--epods--space-inset-m) var(--epods--space-inset-m)' }}>
						{props.children}
					</div>
					{/* <ModalBody>{props.children}</ModalBody> */}
					{(props.cancelButton || props.primaryButton) && (
						<div
							style={{
								padding: '0 var(--epods--space-inset-m) var(--epods--space-inset-m)',
								textAlign: 'right',
							}}
						>
							{/* <ModalFooter> */}
							{props.cancelButton && (
								<Button
									noMargin
									theme="normal secondary"
									onClick={(e: any) => props.onCancelButton && props.onCancelButton(e)}
									allowed={allowed}
									displayMode={displayMode}
									denied={denied}
								>
									Cancel
								</Button>
							)}
							{props.primaryButton && (
								<Button
									noMargin
									onClick={(e: any) => props.onPrimaryButton && props.onPrimaryButton(e)}
									allowed={allowed}
									displayMode={displayMode}
									denied={denied}
								>
									Accept
								</Button>
							)}
							{/* </ModalFooter> */}
						</div>
					)}
				</Modal>
			</ThemeProvider>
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
