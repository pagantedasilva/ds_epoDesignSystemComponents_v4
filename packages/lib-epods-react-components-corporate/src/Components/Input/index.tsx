import { Input as BaseInput } from '@epo/epods-react-components/lib/Components/Input';
import { mergeOverrides } from 'baseui';
import React from 'react';
import { overrides as currentOverrides } from './overrides';
import { InputProps } from './types';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';

export const Input = React.forwardRef((props: InputProps & { onlyIcon?: boolean }, ref) => {
  const { __internal, children, disableFocusRing, error, positive, ...rest } = props;

  const endEnhancer = () => {
    return (
      <div className="d-flex align-items-center">
        <MIcon icon={'check_circle'} color={'var(--epods--input-icon-fill-success)'} focusable={false} />
      </div>
    );
  };

  return (
    <BaseInput
      {...rest}
      ref={ref}
      error={error}
      positive={positive}
      disableFocusRing
      size="default"
      endEnhancer={positive ? endEnhancer : undefined}
      overrides={mergeOverrides(__internal?.overrides || {}, currentOverrides(props))}
      clearable={__internal?.clearable}
    >
      {!props.onlyIcon && children}
    </BaseInput>
  );
});
