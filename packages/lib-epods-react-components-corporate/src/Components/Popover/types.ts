import { PopoverProps as BasePopoverProps } from '@epo/epods-react-components/lib/Components/Popover';

type Placement =
  | 'auto'
  | 'topCenter'
  | 'topStart'
  | 'topEnd'
  | 'rightCenter'
  | 'rightStart'
  | 'rightEnd'
  | 'bottomCenter'
  | 'bottomStart'
  | 'bottomEnd'
  | 'leftCenter'
  | 'leftStart'
  | 'leftEnd';

export const PlacementMap: Record<Placement, Required<Pick<BasePopoverProps, 'placement'>>['placement']> = {
  auto: 'auto',
  topCenter: 'top',
  topStart: 'topLeft',
  topEnd: 'topRight',
  rightCenter: 'right',
  rightStart: 'rightTop',
  rightEnd: 'rightBottom',
  leftCenter: 'left',
  leftStart: 'leftTop',
  leftEnd: 'leftBottom',
  bottomCenter: 'bottom',
  bottomStart: 'bottomLeft',
  bottomEnd: 'bottomRight',
};

export interface PopoverProps extends Omit<BasePopoverProps, 'inverted' | 'placement'> {
  /**
   * Placement of the Popover and it's arrow related to the target.
   * @default "auto"
   */
  placement: Placement;
  /**
   * Whether to show a close icon.
   * @default false
   */
  showCloseIcon?: boolean;
  /**
   * A function that fires on close icon click.
   * Required when showCloseIcon is true.
   */
  onCloseIconClick?: (e: React.SyntheticEvent<HTMLDivElement, MouseEvent>) => void;
}
