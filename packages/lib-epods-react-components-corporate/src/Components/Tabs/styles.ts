import { borderRadius } from '@epo/epods-react-components/lib/Utilities/utils/Theming';
import { focusRing } from '@epo/epods-react-components/lib/Themes/base/focusRing';
import { paddingSize } from '../../Utilities/utils/Theming';

export const hideElement = { style: { display: 'none' } };

export const singleTabStyles = ({ $isActive, disabled }) => ({
  color: `${$isActive ? 'var(--epods--tab-color-active)' : 'var(--epods--tab-color-default)'} !important`,
  position: 'relative',
  fontWeight: 'var(--epods--tab-font-weight)',
  fontSize: 'var(--epods--tabs-default-font-size)',

  ...paddingSize('var(--epods--space-inset-s)'),

  ...borderRadius('var(--epods--border-radius) !important'),

  ':disabled': {
    color: 'var(--epods--tab-color-disabled) !important',
  },

  ':focus-visible': focusRing,

  ':hover': {
    background: 'none !important',

    ...(!$isActive &&
      !disabled && {
        color: 'var(--epods--tab-color-hover) !important',
        ':after': {
          content: "''",
          backgroundColor: 'var(--epods--tab-color-hover)',
          height: '2px',
          bottom: 0,
          position: 'absolute',
          width: '100%',
        },
      }),
  },
});

export const tabsStyles = ({ type }: { type: 'tabs' | 'chips' }) => ({
  TabBorder: hideElement,
  TabHighlight: {
    ...(type === 'tabs'
      ? {
          style: {
            ':after': {
              backgroundColor: 'var(--epods--color-link-text-active)',
              bottom: 'calc(var(--epods--space-inset-xxs) + 1px)',
            },
          },
        }
      : hideElement),
  },

  TabList() {
    return {
      style: {
        // Negative offsets cancel the inset paddings below so the focus ring isn't clipped.
        marginTop: 'var(--epods--space-inset-negative-xxs)',
        marginBottom: 'var(--epods--space-inset-negative-xxs)',
        ...paddingSize('var(--epods--space-inset-xxs)'),

        overflow: 'scroll !important',

        height: 'fit-content',
        scrollbarWidth: 'none',
        '::-webkit-scrollbar': {
          display: 'none',
        },
      },
    };
  },
});
