import { mergeOverrides } from 'baseui';
import { Button } from 'baseui/button';
import React from 'react';
import { useStyletron } from '../../Themes';
import { MIcon } from '../Icon';
import { overrides as customOverrides } from './overrides';
import { IDummyProps } from './types';

export const View = React.forwardRef((props: IDummyProps, ref: any) => {
  const newProps = { ...props };
  const {
    shape = 'default',
    size = 'default',
    iconAfter = undefined,
    iconBefore = undefined,
    overrides,
    ellipsis,
    hideLabel,
    focusInset,
    ...rest
  } = props;
  const [css] = useStyletron();

  const isRadioOrCheckbox = props.mode === 'radio' || props.mode === 'checkbox';
  const ariaCheckedValue = props.isSelected ? 'true' : 'false';
  const ariaChecked = isRadioOrCheckbox ? { 'aria-checked': ariaCheckedValue } : {};

  const _iconSize = () => {
    const { size } = props;

    const sizes = new Set(['large', 'mini']);

    return size && sizes.has(size) ? `var(--epods--button-${size}-size)` : 'var(--epods--button-default-icon-size)';
  };

  return (
    <Button
      {...rest}
      startEnhancer={props.iconBefore ? <MIcon icon={props.iconBefore} size={_iconSize()} /> : props.startEnhancer}
      endEnhancer={props.iconAfter ? <MIcon icon={props.iconAfter} size={_iconSize()} /> : props.endEnhancer}
      overrides={
        overrides
          ? mergeOverrides(customOverrides(props, newProps, !!(props.children || props.text), ariaChecked), overrides)
          : customOverrides(props, newProps, !!(props.children || props.text), ariaChecked)
      }
      ref={ref}
    >
      {props.ellipsis ? (
        <div
          className={css({
            flexGrow: '1',
            overflow: 'hidden',
            whiteSpace: 'nowrap',
            textOverflow: 'ellipsis',
          })}
        >
          {!props.hideLabel && props.children} {!props.hideLabel && props.text}
        </div>
      ) : (
        <>
          {!props.hideLabel && props.children} {!props.hideLabel && props.text}
        </>
      )}
    </Button>
  );
});
