import React from 'react';
import { Checkbox } from 'baseui/checkbox';
import { ISmartProps } from './types';
import { CheckboxDescription } from './styles';
import { overrides as customOverrides } from './overrides';
import { mergeOverrides } from 'baseui';
import meta from '../../meta-data.json';
import { useStyletron } from 'styletron-react';

type EpoType = Omit<ISmartProps, 'css'>;
export const View = React.forwardRef((props: EpoType, ref: any) => {
  const { overrides, checkmarkType, size, checkboxSize, warning, ...rest } = props;
  const [css] = useStyletron();

  return (
    <div
      className={props.className}
      data-epo={`epo-checkbox-${meta.version}`}
      {...{ part: `epo-checkbox-${meta.version}` }}
    >
      <Checkbox
        {...rest}
        ref={ref}
        checkmarkType="default"
        overrides={overrides ? mergeOverrides(customOverrides(props, css), overrides) : customOverrides(props, css)}
      />
      {props.description && (
        <CheckboxDescription
          data-epo={`epo-checkbox-${meta.version}`}
          part={`epo-checkbox-${meta.version}`}
          disabled={props.disabled ? 'disabled' : undefined}
          $labelPlacement={props.labelPlacement}
          $textDisplayMode={props.textDisplayMode}
          $size={props.size}
          $checkboxSize={props.checkboxSize}
        >
          {props.description}
        </CheckboxDescription>
      )}
    </div>
  );
});
