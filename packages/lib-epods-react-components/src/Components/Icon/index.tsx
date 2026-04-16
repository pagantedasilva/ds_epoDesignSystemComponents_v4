import React from 'react';
import { useStyletron } from 'baseui'; // Not importing from theme to prevent circular dependency
import { colors, sizes } from './styles';
import { IIcon } from './types';
import { ligatureList } from './utils/ligature_list';

export const _MIcon = React.forwardRef((props: Omit<IIcon, 'css'>, ref: any) => {
  const { size = 'small', color = 'inherit', icon, className, ...rest } = props;
  const [css] = useStyletron();

  const isPresetSize = ['x-small', 'small', 'medium', 'large', 'x-large'].includes(size);
  const sizeDefinition = isPresetSize ? sizes[size] : size;

  const isPresetColor = ['success', 'error', 'warning', 'info', 'validated', 'information'].includes(color);
  const colorDefinition = isPresetColor ? colors[color] : color;

  return (
    <i
      ref={ref}
      aria-hidden="false"
      data-testid={`${icon as string}-icon`}
      className={`${className} ${css({
        fontSize: sizeDefinition,
        width: sizeDefinition,
        height: sizeDefinition,
        MinWidth: sizeDefinition,
        MinHeight: sizeDefinition,
        MaxWidth: sizeDefinition,
        MaxHeight: sizeDefinition,
        boxSizing: 'content-box',
        color: colorDefinition,
        display: 'inline-block',
      })} epo-icons icon-${icon as string}`}
      {...rest}
    />
  );
});

// Review if forwardRef is working properly
export const MIcon = React.memo(_MIcon);

export const NoIcon = React.forwardRef((props: any, ref: any) => {
  const { size = 'small', color, style, className, ...rest } = props;
  const [css] = useStyletron();

  const isPresetSize = ['x-small', 'small', 'medium', 'large', 'x-large'].includes(size);
  const sizeDefinition = isPresetSize ? sizes[size] : size;

  return (
    <span
      ref={ref}
      aria-hidden="true"
      className={`${className} ${css({
        width: sizeDefinition,
        height: sizeDefinition,
        MinWidth: sizeDefinition,
        MinHeight: sizeDefinition,
        MaxWidth: sizeDefinition,
        MaxHeight: sizeDefinition,
        boxSizing: 'content-box',
        display: 'block',
        ...style,
      })}`}
      {...rest}
    ></span>
  );
});

const _isDSIcon = (ligature_list: string[]) => {
  const ligatureSet = new Set(ligature_list.map((l) => l.toLowerCase()));
  return (icon?: string): boolean => !!icon && ligatureSet.has(icon.toLowerCase());
};

/**
 * Predicate checks if the provided `icon` is a valid ligature from the DS ligature list.
 *
 * @param {string} [icon] - The name of the icon to check (optional).
 * @returns {boolean} Returns `true` if the icon is found in `ligature_list`, otherwise `false`.
 *
 * @example
 * // Assuming ligature_list = ["home", "search", "settings"]
 * isDSIcon("home"); // true
 * isDSIcon("user"); // false
 * isDSIcon();       // false (if no parameter is passed)
 */
export const isDSIcon = _isDSIcon(ligatureList);

/**
 * the list of all available icon ligatures
 */
export { ligatureList } from './utils/ligature_list';

/* export const DIcon = ({ icon, size = '18px', path = '@epo/epods-react-components/lib/Icons/', ...rest }: any) => {
	const isPresetSize = ['x-small', 'small', 'medium', 'large', 'x-large'].includes(size);
	const sizeDefinition = isPresetSize ? sizes[size] : size;
	const pascalCase = (s: string) => {
		const _camelCase = s.replace(/([-_][a-z])/gi, ($1) => {
			return $1.toUpperCase().replace('-', '').replace('_', '');
		});
		return _camelCase.charAt(0).toUpperCase() + _camelCase.slice(1);
	};

	// Storybook not working, even giving a path "../../Icons/"
	// If not working, this DIcon component have to be copied and pasted into projects
	let MyComponent = lazy(() => import(path + pascalCase(icon)));

	return (
		<ErrorBoundary>
			<Suspense
				fallback={
					<span style={{ display: 'inline-block', width: sizeDefinition, height: sizeDefinition }}></span>
				}
			>
				<MyComponent fontSize={size} {...rest} />
			</Suspense>
		</ErrorBoundary>
	);
}; */
