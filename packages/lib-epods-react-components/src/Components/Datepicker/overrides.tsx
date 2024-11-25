import { mergeOverrides } from 'baseui';
import { Input, MaskedInput } from 'baseui/input';
import React from 'react';
import meta from '../../meta-data.json';
import { useStyletron } from '../../Themes';
import { getBaseCustomProps, getFormCustomProps } from '../../Utilities/types/SharedProps';
import { MIcon } from '../Icon';
import { calendarOverrides } from './overridesCalendar';
import { overridesInput } from './overridesInput';
import { DatepickerOverrides } from 'baseui/datepicker';

const InputIcon = ({ size = 'small', icon }: { size?: string; icon?: string }) => {
  const [css] = useStyletron();

  const _iconSize = size == 'large' ? 'var(--epods--button-large-icon-size)' : 'var(--epods--button-default-icon-size)';
  return (
    <MIcon
      icon={icon || 'calendar_today'}
      size={_iconSize}
      color="var(--epods--datepicker-icon-color)"
      className={css({
        marginRight: 'var(--epods--space-inset-negative-splus)',
        display: 'block',
        width: '1em',
        direction: 'rtl',
      })}
    />
  );
};

export const overrides = (props, dataProps, dataAria, IOverrides): DatepickerOverrides => {
  const InputOver = IOverrides
    ? mergeOverrides(overridesInput(props, dataProps), IOverrides?.props?.overrides)
    : overridesInput(props, dataProps);

  const getPlaceholder = (placeholder) => {
    if (placeholder === '') {
      if (props.range) {
        return props.timeSelectStart ? 'dd.mm.yyyy hh:mm - dd.mm.yyyy hh:mm' : 'dd.mm.yyyy - dd.mm.yyyy';
      } else {
        return props.timeSelectStart ? 'dd.mm.yyyy hh:mm' : 'dd.mm.yyyy';
      }
    } else {
      return placeholder;
    }
  };

  const formatDateAsPassword = (date) => {
    if (!date) return '';
    return '\u2022'.repeat(date.length);
  };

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
        startEnhancer: props.iconPosition !== 'after' && <InputIcon size={props.size} icon="calendar_today" />,
        endEnhancer: props.iconPosition === 'after' && <InputIcon size={props.size} icon={props.icon} />,
        clearOnEscape: true,
        overrides: { ...InputOver },
        ...IOverrides?.props,
        disable: !!props.disable,
        password: !!props.password,
      },
      // @ts-ignore
      component: ({ value, ...props }) => {
        return props.password ? (
          <MaskedInput {...props} value={formatDateAsPassword(value)}></MaskedInput>
        ) : (
          <Input {...props} value={value}></Input>
        );
      },
    },
    ...calendarOverrides(),
  };
};
