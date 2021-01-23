import React from 'react';
import { BaseProvider } from 'baseui';
import { Tag } from 'baseui/tag';
import { IDummyProps } from './types';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';
import { Theme } from '../../Themes/epo/themeProvider/ThemeProvider';
import { overrides } from './overrides';

type EpoType = Omit<IDummyProps, 'color'> & withPermissionsProps;

export const View = (props: EpoType) => {
	const { allowed, displayMode, kind = 'neutral', ...rest } = props;

	const TagComponent = () => {
		return (
			<BaseProvider theme={Theme}>
				{props.allowed === false && displayMode && displayMode > 1 && props.denied ? (
					props.denied
				) : (
					<Tag
						{...rest}
						variant={props.variant}
						onActionClick={allowed === false ? undefined : props.onActionClick}
						onClick={allowed === false ? undefined : props.onClick}
						disabled={allowed === false || props.disabled === true}
						closeable={props.displayMode === 1 && allowed === false ? false : props.closeable}
						kind={kind}
						title={props.title}
						overrides={overrides(props)}
					>
						{props.children}
					</Tag>
				)}
			</BaseProvider>
		);
	};

	return (<TagComponent />);
};
