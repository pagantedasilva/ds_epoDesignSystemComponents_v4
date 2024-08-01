/**
 * ---------------------------------
 * Dummy and Smart shared props
 * ----------------------------------
 */
export interface ISharedOwnProps {
  /**
   * Toolbar & Editor configuration
   */
  editorConfiguration?: any;
  /**
   * Data to be displayed on the editor
   */
  data?: any;
  /**
   * Sets editor to disabled state
   */
  disabled?: boolean;
  /**
   * Sets the theme to light/dark
   */
  isDarkTheme?: boolean;
  /**
   * Sets the class property to the root element of the component
   */
  className?: string;
  /**
   * Max height the editor can occupy in px
   */
  maxHeight?: string;
  /**
   * Min height the editor can occupy in px
   */
  minHeight?: string;
  /**
   * Renders component in error state
   */
  error?: boolean;
}

type ISharedProps = ISharedOwnProps;

type ISharedExternalProps = {};
/**
 * ---------------------------------
 * Smart Component types
 * ---------------------------------
 */
export type ISmartProps = ISharedProps & ISharedExternalProps;

/**
 * ---------------------------------
 *  Dummy Component types
 * ---------------------------------
 */
export type IDummyProps = ISharedProps & ISharedExternalProps & IHandlers;

/**
 * ---------------------------------
 * Types for event handlings
 * ---------------------------------
 */
export interface IHandlers {
  onReady?: any;
  onChange?: any;
  onFocus?: any;
  onBlur?: any;
  onError?: any;
}
