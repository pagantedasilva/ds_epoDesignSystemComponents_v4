import { mergeOverrides } from 'baseui';
import { borderColor, borderRadius, borderStyle, borderWidth } from '../../Utilities/utils/Theming';
import { overrides as dropdownOverrides } from './overridesDropdown';
import { overridesInput } from './overridesInput';
import { IOvveridesProps } from './types';

export const overrides = ({
  props,
  css,
  mountNodeRef,
  combinedRef,
  dataProps,
  dataAria,
  noDataAriaProps,
  IOverrides,
  flagOverrides,
}: IOvveridesProps) => {
  const InputOverrides = IOverrides
    ? mergeOverrides(overridesInput(props as any, dataProps, dataAria, noDataAriaProps), IOverrides?.props?.overrides)
    : overridesInput(props as any, dataProps, dataAria, noDataAriaProps);

  return {
    Input: {
      props: {
        overrides: InputOverrides,
      },
    },
    CountrySelect: {
      props: {
        overrides: {
          ...dropdownOverrides(props, !!props.positive, !!props.warning, 'search', css, mountNodeRef, combinedRef),
        },
      },
    },
    CountrySelectDropdownListItem: {
      props: {
        'data-epo': `epo-country-select-dropdown-item`,
        'data-testid': `epo-country-select-dropdown-item`,
      },
      style: ({ children }) => {
        return {
          ...optionContentStyle(
            children?.props?.children?.props?.$selected,
            children?.props?.children?.props?.$isHighlighted,
            props.size
          ),
          ':hover': {
            ...borderColor('var(--epods--color-border-active)'),
          },
        };
      },
    },
    DialCode: {
      style: {
        color: 'var(--epods--color-text-primary)',
      },
    },
    ...flagOverrides,
  };
};

const optionContentStyle = (selected: boolean, highlighted: boolean, size = 'default') => {
  return {
    height: 'auto',
    minHeight: `var(--epods--list-item-${size}-height)`,
    display: 'flex',
    alignContent: 'center',
    backgroundColor: selected ? 'var(--epods--color-bg-active)' : 'transparent',
    fontWeight: '100',
    fontSize: `var(--epods--dropdown-${size}-font-size)`,
    color: 'var(--epods--color-text-primary)',
    ...borderWidth('var(--epods--border-width)'),
    ...borderStyle('solid'),
    ...borderColor(highlighted ? 'var(--epods--color-border-active)' : 'transparent'),
    ...borderRadius('var(--epods--border-radius)'),
    span: {
      fontFamily: 'inherit',
    },
  };
};
