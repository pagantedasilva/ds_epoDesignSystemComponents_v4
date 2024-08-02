import { getBaseCustomProps } from '../../../Utilities/types/SharedProps';
import { groupStyles } from '../styles';
import * as meta from '../../../meta-data.json';

export const BaseComponentStyling = (props: any) => {
  return {
    Root: {
      style: () => {
        return {
          ...groupStyles(props),
        };
      },
      props: {
        'aria-hidden': !props.children ? true : null,
        'data-epo': `epo-buttongroup-${meta.version}`,
        ...getBaseCustomProps(props),
        ...props,
        className: props.className ? `${props.className} buttongroup` : 'buttongroup',
        part: `epo-buttongroup-${meta.version}`,
        role: props.mode,
      },
    },
  } as any;
};
