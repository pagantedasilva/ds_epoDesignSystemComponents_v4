import { ISmartProps } from './types';
import * as meta from '../../meta-data.json';

export const overrides = (props: ISmartProps) => {
  const { overrides, size = 'default', ...rest } = props;

  const TSIZE = {
    mini: 'mini',
    compact: 'compact',
    default: 'default',
    large: 'large',
    'x-large': 'x-large',
  };

  let _globalSize = size;
  let _globalFontSize = 'var(--epods--font-size-p)';
  if (Object.values(TSIZE).includes(size)) {
    _globalSize = 'var(--epods--avatar-' + size + '-size)';
    _globalFontSize = 'var(--epods--avatar-' + size + '-font-size)';
  }

  return {
    Root: {
      style: () => {
        return {
          backgroundColor: 'var(--epods--avatar-background)',
          fontFamily: 'var(--epods--font-base)',
          width: _globalSize,
          minWidth: _globalSize,
          maxWidth: _globalSize,
          height: _globalSize,
          minHeight: _globalSize,
          maxHeight: _globalSize,
        };
      },

      props: {
        'data-epo': `epo-avatar-${meta.version}`,
        part: `epo-avatar-${meta.version}`,
        ...rest,
      },
    },

    Avatar: {
      style: ({ $didImageFailToLoad }: any) => {
        const bg = $didImageFailToLoad ? { backgroundColor: 'var(--epods--avatar-background)' } : {};
        return {
          ...bg,
          width: _globalSize,
          minWidth: _globalSize,
          maxWidth: _globalSize,
          height: _globalSize,
          minHeight: _globalSize,
          maxHeight: _globalSize,
        };
      },
      props: {
        alt: '',
      },
    },

    Initials: {
      props: {
        'aria-hidden': true,
      },
      style: () => {
        return {
          fontFamily: 'var(--epods--font-base)',
          fontSize: _globalFontSize,
          color: 'var(--epods--color-text-inverted)',
        };
      },
    },
  };
};
