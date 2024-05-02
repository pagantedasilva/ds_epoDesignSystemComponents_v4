

import { ButtonProps as BaseButtonProps } from '@epo/epods-react-components-neutral/lib/Components/Button';

export type ButtonProps =
    Omit<Omit<Omit<BaseButtonProps, 'text'>, 'startEnhancer'>, 'endEnhancer'>
    & { onlyIcon?: boolean }
    & { theme?: 'primary' | 'secondary' | 'tertiary' | 'minimal' | 'inverted' | 'minimal-inverted' }
    & { size?: 'large' | 'default' | 'compact' }



