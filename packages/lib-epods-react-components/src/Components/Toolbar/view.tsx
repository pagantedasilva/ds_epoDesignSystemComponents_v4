import React from 'react';
import { IDummyProps } from './types';
import { ToolbarWrapper, toolbarChildStyle } from './styles';
import * as meta from '../../meta-data.json';

const ToolbarContainer = ({ className, children, ...rest }: IDummyProps) => {
	return (
		<ToolbarWrapper data-epo={`epo-toolbar-${meta.version}`} className={className} {...rest}>
			{React.Children.map(children, child => {
				return React.cloneElement(// @ts-ignore
					child, { style: toolbarChildStyle() });
			})}
		</ToolbarWrapper>
	);
};

export const View = (props: IDummyProps) => {
	const { ...rest } = props;
	return (
		<ToolbarContainer {...rest} />
	);
};
