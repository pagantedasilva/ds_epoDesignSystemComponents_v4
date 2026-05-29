import { borderColor } from '../../Utilities/utils/Theming';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import meta from '../../meta-data.json';
import { buttonBaseStyle, buttonKinds, buttonSizes, shapes } from './styles';
import { IDummyProps } from './types';

export const overrides = (props: IDummyProps, newProps: any, childrenText: any, ariaChecked: any) => {
  const {
    iconBefore,
    iconAfter,
    isLoading,
    isSelected,
    startEnhancer,
    endEnhancer,
    buttonGroupShape,
    buttongroupShape,
    ellipsis,
    focusInset,
    hideLabel,
    ...rest
  } = props;

  const _iconMargin = props.size
    ? `var(--epods--button-${props.size}-icon-margin)`
    : 'var(--epods--button-default-icon-margin)';

  return {
    BaseButton: {
      style: ({ $isSelected }) => {
        const _ellipsis = ellipsis
          ? {
              display: 'inline-flex !important',
              justifyContent: 'start',
            }
          : {};
        return {
          ...buttonBaseStyle(),
          ...buttonSizes(props, props, childrenText),
          ...buttonKinds(newProps, $isSelected),
          ...shapes(props),
          position: 'relative',
          ..._ellipsis,
          maxWidth: '100%',
        };
      },
      props: {
        ...getBaseCustomProps(props),
        'data-disabled': props.disabled,
        'data-active': props.isSelected,
        'data-theme': props.theme,
        'data-size': props.size,
        ...rest,
        'data-epo': `epo-button-${meta.version}`,
        part: `epo-button-${meta.version}`,
        ...ariaChecked,
      },
    },
    StartEnhancer: {
      style: () => {
        return !props.iconAfter && !props.children
          ? { marginRight: '0', color: 'inherit' }
          : { marginRight: _iconMargin, color: 'inherit' };
      },
    },
    EndEnhancer: {
      style: () => {
        return !props.iconBefore && !props.children
          ? { marginLeft: '0', color: 'inherit' }
          : { marginLeft: _iconMargin, color: 'inherit' };
      },
    },
    LoadingSpinner: {
      style: () => {
        const borderColorMap = {
          primary: 'var(--epods--color-text-button)',
          secondary: 'var(--epods--color-text-button-secondary)',
          tertiary: 'var(--epods--color-text-button-tertiary)',
        };

        return {
          width: 'var(--epods--font-size-p)',
          height: 'var(--epods--font-size-p)',
          backgroundColor: 'transparent',
          ...borderColor(borderColorMap[props.theme ?? 'inherit'] ?? 'inherit'),
          borderTopColor: 'transparent',
        };
      },
    },
    LoadingSpinnerContainer: {
      style: {
        backgroundColor: 'transparent',
      },
    },
  };
};
