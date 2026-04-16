import { CaptionBase, LabelBase } from './styles';
import meta from '../../meta-data.json';

export const overrides = (props: any) => {
  return {
    Root: {
      props: {
        part: `epo-formcontrol-${meta.version}`,
        'data-epo': `epo-formcontrol-${meta.version}`,
      },
    },
    ControlContainer: {
      style: () => {
        return {
          position: props.isCaptionOverlay ? 'relative' : '',
          marginBottom: 'var(--epods--fcontrol-control-container-margin-bottom, 16px)',
        };
      },
    },
    Label: {
      style: ({ $disabled }: any) => {
        return {
          ...LabelBase($disabled, props.size),
          marginTop: 'var(--epods--fcontrol-label-margin-top, 8px)',
          marginBottom: 'var(--epods--fcontrol-label-margin-bottom)',
        };
      },
      props: {
        ...props['label-props'],
      },
    },
    LabelContainer: {
      style: {
        marginTop: 'var(--epods--fcontrol-label-container-margin-top)',
        marginBottom: 'var(--epods--fcontrol-label-container-margin-bottom)',
      },
    },
    Caption: {
      style: ({ $disabled, $error, $positive }: any) => {
        return {
          ...CaptionBase(
            $disabled,
            $error,
            $positive,
            props.size,
            props.warning,
            props.isCaptionOverlay,
            props.overlayCaptionMinWidth,
            props.overlayCaptionMaxWidth
          ),
          marginTop: 'var(--epods--fcontrol-caption-margin-top)',
          marginBottom: 'var(--epods--fcontrol-caption-margin-bottom)',
        };
      },
      props: {
        ...props['caption-props'],
      },
    },
  };
};
