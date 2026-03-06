import React from 'react';
import {
  tagDefaultStyles,
  tagActionStyles,
  tagOutlinedStyles,
  tagTextStyles,
  getDisabledTextColor,
  getTextColor,
} from './styles';
import { IDummyProps, TSize } from './types';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import { Tooltip } from '../Tooltip';
import { Button } from '../Button';
import { paddingSize } from '../../Utilities/utils/Theming';
import meta from '../../meta-data.json';
import { MIcon } from '../Icon';
import { TagOverrides } from 'baseui/tag';

export const overrides = (
  props: IDummyProps,
  size: keyof typeof TSize,
  onActionKeyDown,
  dataProps,
  dataAria
): TagOverrides => {
  const tagSize = ['mini', 'compact'].includes(size) ? 'compact' : 'default';

  const isOverline = props.theme.includes('outline');
  return {
    Root: {
      style: () => {
        if (isOverline) {
          return {
            ...tagDefaultStyles(props, tagSize),
            ...tagOutlinedStyles(props),
          };
        } else return tagDefaultStyles(props, tagSize);
      },
      props: {
        ...getBaseCustomProps(props),
        ...dataProps,
        ...dataAria,
        'data-epo': `epo-tag-${meta.version}`,
        part: `epo-tag-${meta.version}`,
        className: `tag ${props.className}`,
        role: 'button',
        tabIndex: props.onClick ? 0 : -1,
      },
    },
    Action: {
      style: ({ $isFocused }) => {
        return {
          ...tagActionStyles(props, $isFocused, tagSize),
        };
      },
      props: {
        'data-testid': 'tag-close-button',
        'aria-hidden': undefined,
        role: 'button',
        tabIndex: -1,
      },
    },
    ActionIcon: {
      component: () => (
        <Tooltip tab-index={-1} content={props.disabled ? '' : 'Remove'}>
          <Button
            theme="minimal"
            aria-label="Remove"
            disabled={props.disabled}
            tabIndex={0}
            onKeyDown={(e) => {
              onActionKeyDown && onActionKeyDown(e);
            }}
            onClick={(e) => {
              e.stopPropagation();
              props.onActionClick && props.onActionClick(e);
            }}
            overrides={{
              BaseButton: {
                style: {
                  ...paddingSize('0', '0', '0', '0'),
                  backgroundColor: 'transparent',
                  height: '18px',
                  cursor: props.disabled ? 'not-allowed' : 'pointer',
                  ':hover': {
                    backgroundColor: 'transparent',
                  },
                },
              },
            }}
          >
            <MIcon
              icon="close"
              aria-hidden="true"
              style={{
                cursor: props.disabled ? 'not-allowed' : 'pointer',
                color: props.disabled
                  ? getDisabledTextColor(props.theme)
                  : props.actionIconColor || getTextColor(props.theme),
              }}
              size="var(--epods--tag-close-icon-size)"
              // }
            />
          </Button>
        </Tooltip>
      ),
    },
    Text: {
      style: () => {
        return {
          ...tagTextStyles(props, tagSize),
        };
      },
      props: {
        'data-epo': 'epo-tag-text',
        title: undefined,
      },
    },
  };
};
