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
  const { id, className, placeholder, range, timeSelectStart, inputRef, iconPosition, size, icon, disable, password } =
    props;

  const InputOver = IOverrides
    ? mergeOverrides(overridesInput(props, dataProps), IOverrides?.props?.overrides)
    : overridesInput(props, dataProps);
  const borderColor = 'var(--epods--color-border)';

  const formatDateAsPassword = (date) => {
    if (!date) return '';
    return '\u2022'.repeat(date.length);
  };

  const getDefaultPlaceholder = () => {
    if (range) {
      return timeSelectStart ? 'dd.mm.yyyy hh:mm - dd.mm.yyyy hh:mm' : 'dd.mm.yyyy - dd.mm.yyyy';
    }
    return timeSelectStart ? 'dd.mm.yyyy hh:mm' : 'dd.mm.yyyy';
  };

  return {
    Root: {
      props: {
        className,
        'data-epo': `epo-datepicker-${meta.version}`,
        part: `epo-datepicker-${meta.version}`,
        ...getBaseCustomProps(props),
        ...dataProps,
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
          borderTopColor: borderColor,
          borderRightColor: borderColor,
          borderBottomColor: borderColor,
          borderLeftColor: borderColor,
        },
      },
    },
    Input: {
      props: {
        id,
        inputRef,
        ...dataAria,
        ...getFormCustomProps(props),
        placeholder: placeholder ?? getDefaultPlaceholder(),
        startEnhancer: iconPosition !== 'after' && <InputIcon size={size} icon="calendar_today" />,
        endEnhancer: iconPosition === 'after' && <InputIcon size={size} icon={icon} />,
        clearOnEscape: true,
        overrides: { ...InputOver },
        ...IOverrides?.props,
        disable: !!disable,
        password: !!password,
        ...(props.openOnFocus === false
          ? {
              onFocus: () => {},
            }
          : {}),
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
