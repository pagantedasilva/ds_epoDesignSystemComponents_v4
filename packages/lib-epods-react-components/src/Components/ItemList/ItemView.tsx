import React, { useState } from 'react';
import { useStyletron } from '../../Themes';
import * as meta from '../../meta-data.json';
import { MIcon, NoIcon } from '../Icon';
import { Button } from '../Button';
import { StatefulPopover } from '../Popover';
import { ButtonLists } from '.';
import {
  containerStyle,
  utilEnhancerStyle,
  customLayoutStyle,
  mainButtonStyle,
  splitButtonStyle,
  utilClassName,
  basicItemOptionStyle,
} from './styles';

const utilEnhancer = (item: any, css: any) => {
  if (typeof item.icon == 'string') {
    return (
      <MIcon
        icon={item.icon}
        size="var(--epods--icon-size-small)"
        color="var(--epods--color-text-primary)"
        title={item.icon}
        className={css(utilEnhancerStyle)}
      />
    );
  } else if (typeof item.icon == 'boolean' && item.icon === false) {
    return <NoIcon className={css(utilEnhancerStyle)} />;
  } else {
    return item.icon;
  }
};

export const MainButtonOption = React.forwardRef(
  ({ item, isSelected, onToggle, onClick, actionsOnSelected, ...rest }: any, ref: any) => {
    const [css] = useStyletron();
    const enhancer = utilEnhancer(item, css);

    const focusNextElement = (e: any, _dataKey: any, disabledcount: any) => {
      const findButtonGroup: any = (target: any, loop: number) => {
        const limitParents = 3;
        if (loop <= limitParents) {
          if (target.parentElement.getAttribute('data-epo') == `epo-item-list`) {
            return target.parentElement;
          } else {
            return findButtonGroup(target.parentElement, loop + 1);
          }
        }
        return null;
      };

      let _buttongroupTarget = findButtonGroup(e.target, 0);

      if (_buttongroupTarget) {
        let newPosition = 0;
        let focussableElements;
        let maxItems = _buttongroupTarget.childNodes.length - +disabledcount;
        let minItems = _buttongroupTarget.childNodes.length - +disabledcount - 1;
        switch (e.key) {
          case 'ArrowDown':
            e.preventDefault();
            newPosition = (+_dataKey + 1) % maxItems;
            focussableElements = '[data-keybutton="' + newPosition + '"]';
            _buttongroupTarget.querySelector(focussableElements).focus();
            break;
          case 'ArrowUp':
            e.preventDefault();
            newPosition = _dataKey == 0 ? minItems : +_dataKey - 1;
            focussableElements = '[data-keybutton="' + newPosition + '"]';
            _buttongroupTarget.querySelector(focussableElements).focus();
            break;
        }
      }
    };

    return (
      <button
        data-epo="list-option-button"
        disabled={item.disabled}
        ref={ref}
        onClick={(e) => {
          onToggle && onToggle(item.id);
          onClick && onClick(e);
        }}
        className={css(mainButtonStyle(item))}
        {...rest}
        onKeyDown={(e: any) => {
          focusNextElement(e, item['data-key'], item['data-disabledcount']);
          return true;
        }}
        data-keybutton={item['data-key']}
      >
        {enhancer && <div className={css({ flexShrink: 0, display: 'flex' })}>{enhancer}</div>}
        {!item.customLayout && (
          <div className={css(customLayoutStyle(item))}>
            <div
              className={css({
                flexGrow: '1',
                textOverflow: 'ellipsis',
                overflow: 'hidden',
                whiteSpace: 'nowrap',
              })}
            >
              {item.label}
            </div>
            {item.items && !item.split && (
              <MIcon icon="navigate_next" color="var(--epods--color-text-button-tertiary)" />
            )}
          </div>
        )}
        {item.customLayout && <div className={css({ flexGrow: 1, textAlign: 'left' })}>{item.customLayout}</div>}
      </button>
    );
  }
);

export const BasicItem = React.memo((props: any) => {
  const {
    selected,
    isHighlighted,
    disabled,
    theme,
    size,
    className,
    label,
    icon,
    id,
    checked,
    custom,
    subItemContent,
    subItemPosition,
    subListItemContent,
    subListItemPosition,
    onFocus,
    onBlur,
    actions,
    actionsOnSelected,
    items,
    split,
    splitContent,
    customLayout,
    onSelect,
    onToggle,
    ...rest
  } = props;

  const [css] = useStyletron();
  const splitSubitemsRef = React.useRef(null);
  const subitemsRef = React.useRef(null);
  const [ariaSelected, setAriaSelected] = useState<any>('false');
  const [isSplitSubitemsOpen, setSplitSubitemsOpen] = useState<boolean>(false);
  const [isSubitemsOpen, setSubitemsOpen] = useState<boolean>(false);
  const _role = disabled ? {} : { role: 'button', tabIndex: 0 };
  const { onClick, ...basicProps } = props;

  return (
    <div className={css(containerStyle)}>
      <div /* {..._role} */
        className={`${className} ${css({
          ...utilClassName({ className, props, disabled, isHighlighted, subItemContent, selected, theme, size }),
          width: '100%',
          overflow: 'hidden',
          borderRadius: '4px',
        })}`}
        aria-disabled={disabled ? 'true' : 'false'}
        data-epo={`epo-item-${meta.version}`}
        part={`epo-item-${meta.version}`}
        {...rest}
      >
        <div id={String(id)} className={css(basicItemOptionStyle(selected, isSubitemsOpen))}>
          {!split && items ? (
            <>
              <StatefulPopover
                focusLock
                renderAll
                autoFocus
                inverted
                placement="right"
                mountNode={subitemsRef.current}
                content={
                  <div
                    className="w-100"
                    onClick={(e) => {
                      e.stopPropagation();
                    }}
                  >
                    <ButtonLists items={items || []} />
                  </div>
                }
                onOpen={() => setSubitemsOpen(true)}
                onClose={() => setSubitemsOpen(false)}
              >
                <MainButtonOption item={basicProps} isSelected={isSubitemsOpen} />
              </StatefulPopover>
              <span ref={subitemsRef}></span>
            </>
          ) : (
            <MainButtonOption item={basicProps} onToggle={onToggle} />
          )}
          {((actions && selected && actionsOnSelected) || (actions && !actionsOnSelected)) && (
            <div
              className={css({ flexShrink: 0 })}
              onClick={(e) => {
                e.stopPropagation();
              }}
            >
              {actions}
            </div>
          )}
        </div>
      </div>
      {split && (
        <div className={'mr-xs pl-s border-left border-light'}>
          <StatefulPopover
            focusLock
            renderAll
            autoFocus
            inverted
            placement="right"
            mountNode={splitSubitemsRef.current}
            content={
              <>
                {splitContent}
                <ButtonLists items={items || []} />
              </>
            }
            onOpen={() => setSplitSubitemsOpen(true)}
            onClose={() => setSplitSubitemsOpen(false)}
          >
            <Button
              aria-label="submenu"
              size="mini"
              theme="tertiary-phantom"
              iconBefore="navigate_next"
              isSelected={isSplitSubitemsOpen}
              overrides={{
                BaseButton: {
                  style: splitButtonStyle,
                },
              }}
            />
          </StatefulPopover>
          <span ref={splitSubitemsRef}></span>
        </div>
      )}
    </div>
  );
});
