import React, { SyntheticEvent } from 'react';
import { CheckboxItem, FilterProps, MultiLevelFilterProps, RadioItem, TranslationKeys } from './types';
import { Popover } from '@epo/epods-react-components/lib/Components/Popover';
import { Button } from '../Button';
import { List } from '@epo/epods-react-components/lib/Components/List';
import { Link } from '../Link';
import { useStyletron } from 'styletron-react';
import { listOverrides, popoverOverrides } from './overrides';
import { popoverContentActionButtonStyles, popoverContentWrapperStyles } from './styles';
import { Badge } from '../Badge';
import { defaultTranslations } from './i18n';
import { mergeOverrides } from 'baseui';

const PopoverContent = ({
  items,
  onSelectAll,
  onSaveFilter,
  onResetFilter,
  onItemSelect,
  type,
  disableActionButtons,
  parentCheckboxHandler,
  listRef,
  actionButtonsOverrides,
  children,
  t,
  overrides,
  checkboxOverrides,
}: Omit<FilterProps, 'customTranslations' | 'locale'> &
  Pick<MultiLevelFilterProps, 'parentCheckboxHandler'> & { t: TranslationKeys }) => {
  const [css] = useStyletron();
  const [lastKeyPressed, setLastKeyPressed] = React.useState<string | null>(null);

  const renderActionButtons = () => {
    if (actionButtonsOverrides?.component) {
      const ActionButtons = actionButtonsOverrides.component;
      return <ActionButtons />;
    }

    return (
      <div className={css(popoverContentActionButtonStyles(actionButtonsOverrides?.style))}>
        <Button
          size="small"
          theme="minimal"
          onClick={(e: SyntheticEvent) => onResetFilter?.(e)}
          disabled={disableActionButtons?.resetButton}
        >
          {t.resetFilter}
        </Button>
        <Button
          size="small"
          onClick={(e: SyntheticEvent) => onSaveFilter?.(e)}
          disabled={disableActionButtons?.saveButton}
        >
          {t.save}
        </Button>
      </div>
    );
  };

  return (
    <div className={css(popoverContentWrapperStyles)}>
      {type === 'multi-level' && (
        <Link
          size="small"
          onClick={(e) => onSelectAll?.(e)}
          className={css({
            width: 'fit-content',
          })}
          href="javascript:void(0)"
        >
          {t.selectAll}
        </Link>
      )}
      <div>
        <List
          ref={listRef}
          items={items}
          hideFocusRing
          multiselect={type === 'multi-level'}
          overrides={mergeOverrides(
            listOverrides({
              onItemSelect,
              type,
              parentCheckboxHandler,
              lastKeyPressed,
              setLastKeyPressed,
              checkboxOverrides,
            }),
            overrides
          )}
          onItemSelect={(item) => {
            item.event.stopPropagation();

            if (onItemSelect) {
              onItemSelect(item);
            }
          }}
        />
      </div>
      {children}
      {renderActionButtons()}
    </div>
  );
};

export const View = React.forwardRef((props: FilterProps, ref) => {
  const { items, type, children, popoverProps, locale = 'en', customTranslations, ...rest } = props;

  const [isOpen, setIsOpen] = React.useState(false);

  const t: TranslationKeys = {
    ...defaultTranslations,
    ...customTranslations,
  }[locale];

  const selectedItems =
    type === 'multi-level'
      ? (items as CheckboxItem[]).reduce((acc, curr) => {
          if (curr?.subItems) {
            acc += curr.subItems.filter((item) => item?.checked).length;
          }

          if (curr?.checked && !curr?.subItems) {
            acc += 1;
          }

          return acc;
        }, 0)
      : (items as RadioItem[]).some((item) => item.checked) && 1;

  return (
    <Popover
      ref={ref}
      placement="bottomLeft"
      isOpen={isOpen}
      inverted
      autoFocus
      onEsc={() => setIsOpen(false)}
      onClick={() => setIsOpen(!isOpen)}
      onClickOutside={() => setIsOpen(false)}
      showArrow={false}
      overrides={popoverOverrides}
      content={
        <PopoverContent items={items} type={type} t={t} {...rest}>
          {children}
        </PopoverContent>
      }
      {...popoverProps}
    >
      <Button
        theme="tertiary"
        iconAfter={`keyboard_arrow_${isOpen ? 'up' : 'down'}`}
        overrides={{ EndEnhancer: { style: { marginLeft: 'var(--epods--space-inset-xxs)' } } }}
      >
        <div className="d-flex align-items-center">
          {t.filter}
          {!!selectedItems && (
            <Badge theme="blue" className="ml-xs2">
              {selectedItems}
            </Badge>
          )}
        </div>
      </Button>
    </Popover>
  );
});
