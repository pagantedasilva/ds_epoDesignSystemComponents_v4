import { DropdownProps } from '../Dropdown/types';
import { SelectProps as BaseSelectProps } from '@epo/epods-react-components/lib/Components/Select';

export interface TranslationKeys {
  /**
   * Translations for the "Clear" icon tooltip.
   */
  clearIconTooltip?: string;
  /**
   * Translations for the input placeholder.
   */
  placeholder?: string;
}
export interface Translations {
  /**
   * Locale key that contains the translations.
   */
  [key: string]: TranslationKeys;
}

export type SelectProps = Omit<DropdownProps, 'highlightedSearch' | 'type'> &
  Pick<BaseSelectProps, 'positive' | 'error' | 'clearable' | 'disableClearTooltip'> & {
    /**
     * An object containing custom translation strings.
     * These will override or extend the default translation set for the selected locale.
     */
    customTranslations?: Translations;
    /**
     * The locale code used to determine which language translations to display.
     *
     * @default 'en'
     */
    locale?: string;
  };
