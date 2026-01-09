import { TItem } from '@epo/epods-react-components/lib/Components/Dropdown-button/types';
import { ListProps } from '@epo/epods-react-components/lib/Components/List';
import { PopoverProps } from '@epo/epods-react-components/lib/Components/Popover';
import React, { SyntheticEvent } from 'react';
import { StyleObject } from 'styletron-react';
import { CheckboxOverrides } from 'baseui/checkbox';

interface ActionButtonsOverrides {
  /**
   * Override the styles of the action button wrapper.
   */
  style?: StyleObject;
  /**
   * Component to be rendered in the place of the action buttons.
   */
  component?: () => JSX.Element | null;
}
interface GenericItem extends Pick<TItem, 'label' | 'checked'> {
  /**
   * Unique identifier for the item
   */
  id: string | number;
}

interface DisabledActionButtons {
  /**
   * Disable **Save** button.
   * @type boolean
   */
  saveButton?: boolean;
  /**
   * Disable **Reset** button.
   * @type boolean
   */
  resetButton?: boolean;
}

export interface TranslationKeys {
  /**
   * Translation for the `Reset Filter` button.
   */
  resetFilter: string;
  /**
   * Translation for the `Save` button.
   */
  save: string;
  /**
   * Translation for the `Select all` button.
   */
  selectAll: string;
  /**
   * Translation for the `Filter` count text.
   */
  filter: string;
}

export interface Translations {
  /**
   * Locale key that contains the translations.
   */
  [key: string]: TranslationKeys;
}

export interface CheckboxItem extends GenericItem {
  /**
   * Optional array of nested selectable items
   */
  subItems?: GenericItem[];
}

export interface RadioItem extends GenericItem {
  /**
   * Optional value for the radio item
   */
  value?: string;
}

export interface FilterBaseProps extends Omit<ListProps, 'items'> {
  /**
   * Callback triggered when "Select all" is clicked
   * @param e - React mouse event
   */
  onSelectAll?: React.MouseEventHandler<HTMLAnchorElement>;

  /**
   * Callback triggered when "Reset Filter" button is clicked
   * @param e - Synthetic event
   * @returns {void}
   */
  onResetFilter?: (e: SyntheticEvent) => void;

  /**
   * Callback triggered when "Save" button is clicked
   * @param e - Synthetic event
   * @returns {void}
   */
  onSaveFilter?: (e: SyntheticEvent) => void;

  /**
   * Optional property to control the disabled state of the action buttons.
   */
  disableActionButtons?: DisabledActionButtons;
  /**
   * A React ref for the List component.
   */
  listRef?: React.Ref<any>;
  /**
   * Popover props for overriding default popover behavior.
   */
  popoverProps?: Partial<PopoverProps>;
  /**
   * Overrides for the default action buttons.
   */
  actionButtonsOverrides?: ActionButtonsOverrides;
  /**
   * Custom content to be rendered just below the selection group.
   */
  children?: React.ReactNode;
  /**
   * The locale code used to determine which language translations to display.
   *
   * @default 'en'
   */
  locale?: string;
  /**
   * An object containing custom translation strings.
   * These will override or extend the default translation set for the selected locale.
   */
  customTranslations?: Translations;
  /**
   * Custom overrides for the checkbox item.
   */
  checkboxOverrides?: ((item: CheckboxItem) => CheckboxOverrides) | CheckboxOverrides;
}

export interface RadioFilterProps extends FilterBaseProps {
  /**
   * Type identifier for radio button filters
   */
  type: 'radio';

  /**
   * Array of radio items to display in the filter
   */
  items: RadioItem[];
}

export interface MultiLevelFilterProps extends FilterBaseProps {
  /**
   * Type identifier for multi-level filters
   */
  type: 'multi-level';

  /**
   * Array of checkbox items (potentially with nested subitems) to display in the filter
   */
  items: CheckboxItem[];
  /**
   * Optional callback function to handle the parent checkbox selection.
   *
   * Example scenario: select or de-select all subItems.
   */
  parentCheckboxHandler?: (e: SyntheticEvent, item: CheckboxItem) => void;
}

export type FilterProps = RadioFilterProps | MultiLevelFilterProps;
