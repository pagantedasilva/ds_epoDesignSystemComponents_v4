import { CaptionBase, LabelBase } from '../styles';
import * as meta from '../../../meta-data.json';

export const BaseComponentStyling = (props: any) => {
  return {
    Root: {
      props: {
        part: `epo-formcontrol-${meta.version}`,
        'data-epo': `epo-formcontrol-${meta.version}`,
      },
    },
    Label: {
      style: ({ $disabled, $error, $positive }: any) => {
        return {
          ...LabelBase($disabled, $error, $positive, props.size),
          marginBottom: '5px',
        };
      },
      props: {
        ...props['label-props'],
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
          marginTop: '5px',
          backgroundColor: 'red',
        };
      },
      props: {
        ...props['caption-props'],
      },
    },
  };
};
