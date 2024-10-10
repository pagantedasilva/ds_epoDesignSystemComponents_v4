import { FormControl as BaseFormControl } from '@epo/epods-react-components/lib/Components/Form-control';
import React, { ReactNode } from 'react';
import { useStyletron } from '../../Themes';
import { Helper } from './partials/helper';
import { baseOverridenStyles, labelWrapperStyles } from './styles';
import { FormControlProps } from './types';

export const FormControl = React.forwardRef((props: FormControlProps, ref) => {
  const { children, label, caption, error, disabled, ...rest } = props;
  const [css] = useStyletron();

  return (
    <BaseFormControl
      {...rest}
      ref={ref}
      label={<span className={css(labelWrapperStyles)}>{label as ReactNode}</span>}
      caption={caption}
      error={error}
      disabled={disabled}
      overrides={{
        Label: {
          style: { ...baseOverridenStyles(props) },
        },
        Caption: {
          component: () => <Helper caption={caption as ReactNode} error={error as ReactNode} disabled={disabled} />,
        },
      }}
    >
      {children}
    </BaseFormControl>
  );
});

export { Label as FormControlLabel } from './partials/label';
export { Tooltip as FormControlTooltip } from './partials/tooltip';
