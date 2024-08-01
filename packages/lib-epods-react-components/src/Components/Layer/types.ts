import { TooltipProps } from '../Tooltip';

export type PlacementType =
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

export type TriggerType = 'click' | 'hover';

export type SizeType = 'default' | 'large' | 'compact' | 'mini';

export interface WrapperProps extends TooltipProps {
  forwardedRef: React.RefObject<any>;
  offset: {
    top: number;
    left: number;
  };
  color: string;
  placement: PlacementType;
  triggerType: TriggerType;
  children: React.ReactNode;
}

export interface LayerTooltipProps {
  content?: React.ReactNode;
  size?: SizeType;
  placement?: PlacementType;
  mouseTooltipDelay?: number;
  mouseTooltipLifetime?: number;
  triggerType?: TriggerType;
  children?: React.ReactNode;
}
