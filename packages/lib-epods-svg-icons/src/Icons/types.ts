export type SvgIconProps = {
  /**
   * Node passed into the SVG element.
   */
  children: React.ReactNode;
  /**
   * Override or extend the styles applied to the component.
   */
  classes: object;
  /**
   * @ignore
   */
  className: string;
  /**
   * The color of the component. It supports those theme colors that make sense for this component.
   * You can use the `htmlColor` prop to apply a color attribute to the SVG element.
   * @default 'inherit'
   */
  color: 'inherit' | 'action' | 'disabled' | 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning';
  /**
   * The component used for the root node.
   * Either a string to use a HTML element or a component.
   */
  component: React.ReactNode;
  /**
   * The fontSize applied to the icon. Defaults to 24px, but can be configure to inherit font size.
   * @default 'medium'
   */
  fontSize: 'x-small' | 'small' | 'medium' | 'large' | 'x-large' | (string & Record<never, never>);
  /**
   * Applies a color attribute to the SVG element.
   */
  htmlColor: string;
  /**
   * The shape-rendering attribute. The behavior of the different options is described on the
   * [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/shape-rendering).
   * If you are having issues with blurry icons you should investigate this prop.
   */
  //shapeRendering: string,
  /**
   * Provides a human-readable title for the element that contains it.
   * https://www.w3.org/TR/SVG-access/#Equivalent
   */
  titleAccess: string;
  /**
   * Allows you to redefine what the coordinates without units mean inside an SVG element.
   * For example, if the SVG element is 500 (width) by 200 (height),
   * and you pass viewBox="0 0 50 20",
   * this means that the coordinates inside the SVG will go from the top left corner (0,0)
   * to bottom right (50,20) and each unit will be worth 10px.
   * @default '0 0 24 24'
   */
  viewBox: string;
};

export type TInternal = {
  /**
   * internal flag for the icons from EPO-DS-Icon-Font-V3
   */
  v3: boolean;
};
