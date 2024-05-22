import { TooltipProps } from "../Tooltip";

export interface WrapperProps extends TooltipProps {
	forwardedRef: React.RefObject<any>;
	offset: {
		top: number;
		left: number;
	};
	color: string;
	placement:
	| 'bottom'
	| 'left'
	| 'right'
	| 'top'
	| 'auto'
	| 'bottomRight'
	| 'rightBottom'
	| 'topLeft'
	| 'topRight'
	| 'rightTop'
	| 'bottomLeft'
	| 'leftBottom'
	| 'leftTop';
	triggerType: 'click' | 'hover';
	children: React.ReactNode;
}

export interface LayerTooltipProps {
	content?: React.ReactNode;
	size?: 'default' | 'large' | 'compact' | 'mini';
	placement?:
	| 'bottom'
	| 'left'
	| 'right'
	| 'top'
	| 'auto'
	| 'bottomRight'
	| 'rightBottom'
	| 'topLeft'
	| 'topRight'
	| 'rightTop'
	| 'bottomLeft'
	| 'leftBottom'
	| 'leftTop';
	mouseTooltipDelay?: number;
	mouseTooltipLifetime?: number;
	triggerType?: 'click' | 'hover';
	children?: React.ReactNode;
}