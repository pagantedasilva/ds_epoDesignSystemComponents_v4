import React from 'react';
import { Button } from '../Button';
import { IDummyProps } from './types';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';
import { Icon } from '../Icon';
import { localeDialog } from './i18n';

type EpoType = IDummyProps & withPermissionsProps;
export const DialogChildren = (props: EpoType) => {
	const { allowed = true, displayMode = 0, denied = null, ...rest } = props;
	return (
		<>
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
					{props.icon && <Icon icon={props.icon} for="dialog" />}
					{props.header}
				</h3>
			</div>
			{/* </ModalHeader> */}
			<div style={{ padding: '0 var(--epods--space-inset-m) var(--epods--space-inset-m)' }}>{props.children}</div>
			{/* <ModalBody>{props.children}</ModalBody> */}
			{(props.onCancelButton || props.onPrimaryButton) && (
				<div
					style={{
						padding: '0 var(--epods--space-inset-m) var(--epods--space-inset-m)',
						textAlign: 'right',
					}}
				>
					{/* <ModalFooter> */}
					{props.onCancelButton && (
						<span style={{ paddingRight: 'var(--epods--space-inset-s)' }}>
							<Button
								theme="normal secondary"
								onClick={(e: any) => props.onCancelButton && props.onCancelButton(e)}
								//allowed={allowed} // TODO: use withPermission HOC
								//displayMode={displayMode}
								//denied={denied}
							>
								{props.cancelButton || localeDialog.cancel}
							</Button>
						</span>
					)}
					{props.onPrimaryButton && (
						<Button
							onClick={(e: any) => props.onPrimaryButton && props.onPrimaryButton(e)}
							//allowed={allowed} // TODO: use withPermission HOC
							//displayMode={displayMode}
							//denied={denied}
						>
							{props.primaryButton || localeDialog.accept}
						</Button>
					)}
					{/* </ModalFooter> */}
				</div>
			)}
		</>
	);
};
