import { buttonBaseStyle, buttonKinds, buttonSizes, shapes } from '../styles';
import * as meta from '../../../meta-data.json';

export const BaseComponentStyling = (props: any, childrenText: any, ariaChecked: any) => {
  const { iconBefore, iconAfter, isLoading, isSelected, startEnhancer, endEnhancer, ...rest } = props;
  return {
    BaseButton: {
      style: ({ isSelected }: any) => {
        return {
          ...buttonBaseStyle(props),
          ...buttonSizes(props, props, childrenText),
          ...buttonKinds({ ...props, kind: props.theme }, isSelected, props.navigationStyle),
          ...shapes(props),
          position: 'relative',
        };
      },
      props: {
        ...rest,
        'data-epo': `epo-button-${meta.version}`,
        part: `epo-button-${meta.version}`,
        ...ariaChecked,
      },
    },
    LoadingSpinner: {
      style: () => {
        return {
          width: 'var(--epods--font-size-p)',
          height: 'var(--epods--font-size-p)',
          borderRightColor: 'var(--epods--color-btn-link-disabled)',
          borderBottomColor: 'var(--epods--color-btn-link-disabled)',
          borderLeftColor: 'var(--epods--color-btn-link-disabled)',
          borderTopColor: 'white',
        };
      },
    },
  } as any;
};
