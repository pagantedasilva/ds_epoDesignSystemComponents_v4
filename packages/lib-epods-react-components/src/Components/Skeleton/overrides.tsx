import { rootStyle, rowStyle } from './styles';
import { IDummyProps } from './types';
import { SkeletonOverrides } from 'baseui/skeleton/types';

export const overrides = (props: IDummyProps): SkeletonOverrides => {
  return {
    Root: {
      style: () => {
        return {
          ...rootStyle(props),
        };
      },
      props: {
        'data-epo': 'epo-skeleton',
        'aria-hidden': true,
      },
    },
    Row: {
      style: () => {
        return {
          ...rowStyle(props),
        };
      },
      props: {
        'data-epo': 'epo-skeleton',
      },
    },
  };
};
