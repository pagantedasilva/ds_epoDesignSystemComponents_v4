import React, { useEffect } from 'react';
import { Button } from '../Button';
import { ButtonGroup } from '../Button-group';
import { DropdownButton } from '../Dropdown-button';
import { IDummyProps } from './types';
import { TItem } from '../Dropdown-button/types';

export type SplitButtonProps = IDummyProps & Omit<React.ComponentPropsWithRef<'span'>, 'css'>;

export const SplitButton = React.forwardRef((props: SplitButtonProps, ref: any) => {
  const {
    labeledBy = 'label',
    label,
    icon,
    size,
    theme = 'primary',
    labelFromOptions = false,
    toggleActionButton = false,
    hideSelected = false,
    onItemSelect,
    onClickActionButton,
    items,
    actionButtonProps,
    optionsButtonProps,
    ...rest
  } = props;

  const [buttonLabel, setButtonLabel] = React.useState<TItem>();
  const [selected, setSelected] = React.useState(false);

  useEffect(() => {
    if (labeledBy) {
      setButtonLabel(props?.items[0] || {});
    }
  }, [labeledBy, props]);

  const _iconB: any =
    labeledBy === 'icon' || labeledBy === 'icon-label'
      ? {
          iconBefore: (!icon && buttonLabel?.icon) || icon,
        }
      : {};

  const _label =
    labeledBy === 'label' || labeledBy === 'icon-label' ? (!label && buttonLabel?.label) || label : undefined;

  return (
    <ButtonGroup
      {...rest}
      aria-label="button-group"
      ref={ref}
      theme={theme}
      size={size}
      selected={selected ? [0] : []}
      onClick={(item, index) => {
        if (index === 0 && buttonLabel) {
          toggleActionButton && setSelected(!selected);
          onClickActionButton && onClickActionButton(selected, buttonLabel);
        }
      }}
      data-disabled={props?.disabled?.toString() || 'false'}
      data-labeledby={props.labeledBy}
      data-hideselected={props?.hideSelected?.toString() || 'false'}
      data-labelfromoptions={props?.labelFromOptions?.toString() || 'false'}
      data-toggleactionbutton={props?.toggleActionButton?.toString() || 'false'}
      data-theme={props.theme}
      data-size={props.size}
    >
      <Button
        {...actionButtonProps}
        isSelected={selected}
        children={_label}
        {..._iconB}
        aria-label={labeledBy == 'icon' ? _label : undefined}
        overrides={{
          BaseButton: {
            props: {
              role: 'button',
              'aria-pressed': selected,
              'aria-checked': undefined
            }
          },
        }}
      />
      <DropdownButton
        {...optionsButtonProps}
        aria-label="Optional actions"
        aria-haspopup="listbox"
        buttonGroupShape="last"
        styleListContainer={{
          width: 'content-fit',
        }}
        popoverPlacement={'bottomRight'}
        icon={null as any}
        onItemSelect={({ item }: any) => {
          labelFromOptions && setButtonLabel(item);
          onItemSelect && onItemSelect(item);
        }}
        items={
          items.filter((val) => {
            if (props.hideSelected && val.id == buttonLabel?.id) {
              return false;
            }
            return true;
          }) as any
        }
      />
    </ButtonGroup>
  );
});
