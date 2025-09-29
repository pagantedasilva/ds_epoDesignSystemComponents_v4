import React from 'react';
import {
  //closeIconStyle, TODO: @Ionut - standardize the close icons
  dropdownStatusStyle,
  inputPresetMultiStyle,
  inputSizesStyle,
  optionContentStyle,
  popOverBodyStyle,
  rootStyle,
  tagOverrideDropdown,
  valueContainerInputBadge,
  valueContainerPaddingStyles,
} from '../styles';
import meta from '../../../meta-data.json';
import { marginSize, paddingSize } from '../../../Utilities/utils/Theming';
import { Delete } from 'baseui/icon';
import { ConfigurationOverride } from 'baseui/helpers/overrides';

export const BaseComponentStyling = (props: any): ConfigurationOverride => ({
  Root: {
    style: () => {
      return { ...rootStyle() };
    },
  },
  /* BORDER AND COLORS */
  ControlContainer: {
    style: ({ $isFocused, $error, $disabled, $positive }: any) => {
      const { readOnly = false } = props;

      return {
        ...dropdownStatusStyle($error, $positive, $isFocused, $disabled, readOnly),
      };
    },
    props: { 'data-epo': `epo-dropdown-${meta.version}`, part: `epo-dropdown-${meta.version}` },
  },
  /* SPACING */
  SingleValue: {
    style: () => {
      return { ...inputSizesStyle(props) };
    },
  },
  Input: {
    style: () => {
      return {
        ...inputPresetMultiStyle(props),
        ...inputSizesStyle(props),
      };
    },
  },
  Placeholder: {
    style: () => {
      const display = props.preset === 'multi' ? { display: 'none' } : {};
      return {
        ...display,
        ...inputSizesStyle(props),
      };
    },
  },
  ValueContainer: {
    style: () => {
      return {
        cursor: props.preset === 'multi' ? 'pointer' : undefined,
        ...valueContainerInputBadge(props),
        ...valueContainerPaddingStyles(props), // left paddings
        color: 'var(--epods--color-text-primary)',
      };
    },
  },
  /* IconsContainer: { TODO: @Ionut - standardize the close icons
		style: ({ $isFocused }: { $isFocused: boolean }) => {
			return {
				...(closeIconStyle(props, $isFocused) as any),
			};
		},
	}, */
  /* DROPDOWN */
  Popover: {
    props: {
      overrides: {
        Body: {
          style: () => ({
            ...popOverBodyStyle(),
          }),
          props: {
            'data-epo': `epo-dropdown-${meta.version}`,
            part: `epo-dropdown-${meta.version}`,
          },
        },
      },
    },
  },
  ClearIcon: {
    component: (props: any) => (
      <Delete
        role="button"
        tabIndex={0}
        style={{
          fontSize: '18px',
          cursor: 'pointer',
          width: '22px',
          height: '22px',
        }}
        {...props}
      />
    ),
  },
  OptionContent: {
    style: ({ $selected, $isHighlighted }: any) => {
      return { ...optionContentStyle($selected, $isHighlighted, { preset: 'single' }) };
    },
  },
  DropdownListItem: {
    style: () => {
      return {
        ...marginSize('0', '0', '0', '0'),
        ...paddingSize('0', '0', '0', '0'),
        backgroundColor: 'var(--epods--color-bg-third-elevation)',
      };
    },
  },
  Dropdown: {
    style: () => {
      return {
        ...paddingSize('0', '0', '0', '0'),
        boxShadow: 'none',
        ':focus': { outline: '0' },
      };
    },
  },
  DropdownContainer: {
    style: () => {
      return {
        boxShadow: 'none',
        backgroundColor: 'var(--epods--color-bg-third-elevation)',
      };
    },
    props: { 'data-epo': `epo-dropdown-${meta.version}`, part: `epo-dropdown-${meta.version}` },
  },
  /* TAGS OVERRIDES */
  MultiValue: {
    ...tagOverrideDropdown(props),
  },
});
