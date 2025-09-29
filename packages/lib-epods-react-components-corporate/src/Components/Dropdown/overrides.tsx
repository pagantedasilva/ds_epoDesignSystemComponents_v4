import { DropdownProps } from './types';
import { dropdownStyles, getOptionContentStyling } from './styles';
import { SelectOverrides } from 'baseui/select';
import React from 'react';
import { useStyletron } from '../../Themes';
import {
  borderWidth,
  borderStyle,
  borderColor,
  borderRadius,
  paddingSize,
} from '@epo/epods-react-components/lib/Utilities/utils/Theming';

const CustomOptgroupHeader = ({ $selected, $isHighlighted, $disabled = true, children, options, css, type, size }) => {
  const isFirstHeader = options && Object.keys(options)[0] === children;

  return (
    <>
      {!isFirstHeader && (
        <div
          tabIndex={-1}
          className={css(
            getOptionContentStyling({
              $selected,
              $isHighlighted,
              $disabled,
              type,
              size,
              isSeparator: true,
            })
          )}
        >
          <div
            data-epo="epo-corporate-dropdown-option-separator"
            className={css({
              cursor: 'default',
              width: '100%',
              borderBottom: '1px solid var(--epods--dropdown-popover-border-color)',
            })}
          ></div>
        </div>
      )}
      <div
        className={css(
          getOptionContentStyling({
            $selected,
            $isHighlighted,
            $disabled,
            type,
            size,
            isGroup: true,
          })
        )}
      >
        {children}
      </div>
    </>
  );
};

export const overrides = (props: DropdownProps): SelectOverrides => {
  const { size = 'regular', type = 'simple', options } = props;
  const [css] = useStyletron();

  return {
    Dropdown: {
      style: {
        ...dropdownStyles,
      },
    },
    DropdownContainer: {
      style: {
        ...borderRadius('inherit'),
      },
    },
    StatefulMenu: {
      props: {
        overrides: {
          OptgroupHeader: {
            component: (props) => (
              <CustomOptgroupHeader {...props} css={css} size={size} type={type} options={options} />
            ),
          },
        },
      },
    },
    Popover: {
      props: {
        overrides: {
          Body: {
            style: () => ({
              backgroundColor: 'var(--epods--color-corporate-neutral-white)',
              boxShadow: 'var(--epods--dropdown-popover-box-shadow)',
              ...borderWidth('var(--epods--border-width)'),
              ...borderStyle('solid'),
              ...borderColor('var(--epods--color-corporate-cool-grey-73)'),
              ...borderRadius('var(--epods--border-radius)'),
              ...paddingSize('0', '0', '0', '0'),
            }),
          },
          Inner: {
            style: {
              ...borderRadius('inherit'),
            },
          },
        },
      },
    },
    OptionContent: {
      style: ({ $selected, $isHighlighted, $disabled, children }) => {
        const { children: labelItem } = children.props;
        const isSeparator = labelItem.props?.['data-epo']?.includes('separator');
        return getOptionContentStyling({ $selected, $isHighlighted, $disabled, type, size, isSeparator });
      },
      props: {
        'data-epo': 'epo-corporate-dropdown-option-content',
      },
    },
  };
};
