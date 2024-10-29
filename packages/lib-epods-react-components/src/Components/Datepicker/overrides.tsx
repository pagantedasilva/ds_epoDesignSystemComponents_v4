import React from 'react';
import { MIcon } from '../Icon';
import { getBaseCustomProps, getFormCustomProps } from '../../Utilities/types/SharedProps';
import { ISmartProps } from './types';
import { useStyletron } from '../../Themes';
import { mergeOverrides } from 'baseui';
import * as meta from '../../meta-data.json';
import { overridesInput } from './overridesInput';
import { overridesShared as calendarOverrides } from '../Calendar-base/overrides'; //(props: any, dataProps: any, dataAria: any, propsRest: any)

const InputIcon = ({ size = 'small', icon }: { size?: string; icon?: string }) => {
  const [css]: any = useStyletron();

  const _iconSize = size == 'large' ? 'var(--epods--button-large-icon-size)' : 'var(--epods--button-default-icon-size)';
  return (
    <MIcon
      icon={icon}
      size={_iconSize}
      color='var(--epods--datepicker-icon-color)' // In neutral should be var(--epods--color-text-primary)
      className={css({
        marginRight: 'var(--epods--space-inset-negative-xs2)',
        display: 'block',
        width: '1em',
        direction: 'rtl',
      })}
    />
  );
};

export const overrides = (props: ISmartProps, dataProps: any, dataAria: any, propsRest: any, IOverrides: any) => {

  const InputOver = IOverrides
    ? mergeOverrides(
        overridesInput(props as any, dataProps, dataAria, propsRest) as any,
        IOverrides?.props?.overrides as any
      )
    : overridesInput(props as any, dataProps, dataAria, propsRest);

    console.log('props en NEUTRAL overrides');
    console.log({props});

  return {
    Root: {
      props: {
        ...{
          className: props.className,
          'data-epo': `epo-datepicker-${meta.version}`,
          part: `epo-datepicker-${meta.version}`,
          ...getBaseCustomProps(props),
          ...dataProps,
        },
        style: {
          borderRadius: '4px',
          borderTopWidth: '1px',
          borderRightWidth: '1px',
          borderBottomWidth: '1px',
          borderLeftWidth: '1px',
          borderTopStyle: 'solid',
          borderRightStyle: 'solid',
          borderBottomStyle: 'solid',
          borderLeftStyle: 'solid',
          borderTopColor: 'var(--epods--color-border)',
          borderRightColor: 'var(--epods--color-border)',
          borderBottomColor: 'var(--epods--color-border)',
          borderLeftColor: 'var(--epods--color-border)',
        },
      },
    },
    Input: {
      props: {
        style: { display: 'none'},
        id: props.id,
        ...dataAria,
        ...getFormCustomProps(props),
        placeholder: props.placeholder
          ? props.placeholder
          : props.range
            ? props.timeSelectStart
              ? 'dd.mm.yyyy hh:mm - dd.mm.yyyy hh:mm'
              : 'dd.mm.yyyy - dd.mm.yyyy'
            : props.timeSelectStart
              ? 'dd.mm.yyyy hh:mm'
              : 'dd.mm.yyyy',
        startEnhancer: (props.iconPosition && props.iconPosition === 'before') ? <InputIcon size={props.size} icon={props.icon} />: <InputIcon size={props.size} icon='calendar_today'/>,
        endEnhancer: props.iconPosition == 'after' && <InputIcon size={props.size} icon={props.icon} />,
        clearOnEscape: true,
        overrides: { ...InputOver },
        ...IOverrides?.props,
        readOnly: props.readOnly ? 'readonly' : false,
      },
    },
    ...calendarOverrides(props, dataProps, dataAria, propsRest),
  };
};
