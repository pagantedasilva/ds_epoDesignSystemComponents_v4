import React from 'react';
import { tooltipBaseStyle, tooltipArrow } from './styles';
import { BaseProvider } from 'baseui';
import { Theme } from '../../Themes/epo/index';
import { StatefulTooltip as BWStatefulTooltip } from 'baseui/tooltip';
import { ITooltipProps } from './ITooltip';
import { Icon } from '../Icon';


export const StatefulTooltip: React.FC<ITooltipProps> = (props: ITooltipProps) => {
	const { content, ...rest } = props;
	const pos = props.position ? props.position : 'auto';
	const newContent = () => {
		return (
			<div style={{ display: 'flex' }}>
				<span>{props.iconBefore && <Icon icon={props.iconBefore} color="white" />}</span>
				<span>{props.content}</span>
				<span>{props.iconAfter && <Icon icon={props.iconAfter} color="white" />}</span>
			</div>
		);
	};

	const TooltipComponent = () => {
		return (
			<BWStatefulTooltip
				showArrow
				placement={pos}
				content={newContent}
				{...rest}
				overrides={{
					Inner: {
						style: tooltipBaseStyle,
					},
					Body: {},
					Arrow: {
						style: tooltipArrow,
					},
				}}
			>
				{props.children}
			</BWStatefulTooltip>
		);
	};

	return (
		<BaseProvider theme={Theme}>
			<TooltipComponent />
		</BaseProvider>
	);
};
