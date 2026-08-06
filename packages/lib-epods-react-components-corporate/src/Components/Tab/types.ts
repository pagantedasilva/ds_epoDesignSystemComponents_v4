import { EpoType as BaseTabProps } from '@epo/epods-react-components/lib/Components/Tab';
import { BaseCustomProps } from '@epo/epods-react-components/lib/Utilities/types/SharedProps';
import { ChipProps } from '../Chip/types';

export type TabProps = BaseTabProps;

export type ThemeOptions =
  | 'indigo'
  | 'cyan'
  | 'blue-grey'
  | 'outline'
  | 'outline-indigo'
  | 'outline-cyan'
  | 'outline-blue-grey';

export type TagSizeOptions = 'mini' | 'compact' | 'default' | 'large';

export type ChipTabProps = BaseTabProps &
  BaseCustomProps &
  Omit<ChipProps, 'color' | 'size' | 'theme'> & {
    /**
     * Reference to the root element.
     */
    rootref?: any;

    /**
     * Defines the variant of the component.
     */
    theme?: ThemeOptions;

    /**
     * Size of the tag.
     */
    tagSize?: TagSizeOptions;

    /**
     * Custom color for the component.
     */
    customColor?: string;

    /**
     * Text color of the component.
     */
    textColor?: string;

    /**
     * Hover color for actions within the component.
     */
    actionHoverColor?: string;

    /**
     * Icon color for actions within the component.
     */
    actionIconColor?: string;

    /**
     * Hover color of the component.
     */
    hoverColor?: string;

    /**
     * Active color of the component.
     */
    activeColor?: string;

    /**
     * Active color for actions within the component.
     */
    actionActiveColor?: string;

    /**
     * Additional class name(s) for styling.
     */
    className?: string;
  };
