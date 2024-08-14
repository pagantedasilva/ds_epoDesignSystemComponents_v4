import { mergeOverrides } from 'baseui';
import { Radio } from 'baseui/radio';
import React from 'react';
import * as meta from '../../meta-data.json';
import { StyleObject, useStyletron } from '../../Themes';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { CheckboxDescription } from '../Checkbox/styles';
import { overrides as customOverrides } from './overrides';
import { IDummyProps } from './types';
import { RadioDescription } from './styles';

export const View = React.forwardRef((props: IDummyProps, ref: any) => {
  const HTMLAttrs = getHTMLAttributes(props);
  const { overrides, ...rest } = props;
  const [css] = useStyletron();

  return (
    <div className={props.className + ' ' + css({ maxWidth: '100%' })}>
      <Radio
        {...rest}
        ref={ref}
        description={undefined}
        overrides={
          overrides
            ? (mergeOverrides(
                customOverrides(props, HTMLAttrs.dataProps, HTMLAttrs.ariaProps) as any,
                overrides as any
              ) as any)
            : (customOverrides(props, HTMLAttrs.dataProps, HTMLAttrs.ariaProps) as StyleObject)
        }
      />
      {props.description && (
        <RadioDescription
          data-epo={`epo-checkbox-${meta.version}`}
          part={`epo-checkbox-${meta.version}`}
          textDisplayMode={props.textDisplayMode}
          size={props.size}
          error={props.error}
          overrides={props.overrides?.Description}
        >
          {props.description}
        </RadioDescription>
      )}
    </div>
  );
});
