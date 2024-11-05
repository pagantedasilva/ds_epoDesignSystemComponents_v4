import React, { useState } from 'react';
import { Popover } from '../../Popover/index';
import { ItemWrapper, MainButtonOption } from './DeclarativeView';
import useOnClickOutside from '../../../Utilities/hooks/useOnClickOutside';

export const ParentItem = ({
  item,
  id,
  label,
  disabled,
  actions,
  subitems,
  mainButtonProps,
  index,
  parent,
  icon,
  iconSize,
  size,
  className,
  wrapperClassName,
  openOnHover,
  anchored,
  ...rest
}: any) => {
  const splitSubitemsRef = React.useRef<any>(null);
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);

  const { ref } = useOnClickOutside(() => {
    setIsPopoverOpen(false);
  });

  const { onKeyDown, ...restMainButtonProps } = mainButtonProps;
  const ARROW_RIGHT = 39;
  const ARROW_LEFT = 37;
  /* 
	const ariaSelected = selected ? {"aria-selected": "true"} : {}
	const ariaDisabled = disabled ? {"aria-disabled": "true"} : {} */

  let timeoutID;

  const _chevron = anchored == 'right' ? { iconBefore: 'navigate_before' } : { iconAfter: 'navigate_next' };

  return (
    <div ref={ref} className={className} data-testid="item-list-parent-item">
      <div
        onMouseEnter={(e) => {
          openOnHover &&
            setIsPopoverOpen((prev) => {
              clearTimeout(timeoutID);
              return true;
            });
        }}
        onMouseLeave={(e) => {
          if (openOnHover) {
            timeoutID = setTimeout(() => {
              setIsPopoverOpen(false);
            }, 75);
          }
        }}
      >
        <ItemWrapper key={id} {...rest} id={id} className={`d-flex align-items-center ${wrapperClassName}`} size={size}>
          <Popover
            focusLock
            renderAll
            autoFocus
            inverted
            placement={anchored == 'right' ? 'leftTop' : 'rightTop'}
            mountNode={splitSubitemsRef.current}
            content={<div className="p-xs">{subitems}</div>}
            showArrow={false}
            ignoreBoundary
            isOpen={isPopoverOpen}
            onEsc={() => {
              setIsPopoverOpen(false);
            }}
            onClick={(e) => {
              setIsPopoverOpen((prev) => {
                return !prev;
              });
            }}
            overrides={{
              Body: {
                style: {
                  marginTop: '0',
                  marginBottom: '0',
                  marginRight: '0',
                  marginLeft: '0',
                  boxShadow: 'var(--epods--box-shadow-third-bottom) !important',
                  borderTopLeftRadius: '4px',
                  borderTopRightRadius: '4px',
                  borderBottomRightRadius: '4px',
                  borderBottomLeftRadius: '4px',
                },
              },
            }}
          >
            <MainButtonOption
              disabled={disabled}
              /* childItems={item.subitems} */
              icon={icon}
              iconSize={iconSize}
              size={size}
              isSelected={rest.selected}
              {...restMainButtonProps}
              aria-expanded={isPopoverOpen ? 'true' : 'false'}
              aria-haspopup="true"
              anchored={anchored}
              onKeyDown={(e) => {
                onKeyDown(e);
                if (anchored == 'right') {
                  if (e.keyCode == ARROW_LEFT) {
                    setIsPopoverOpen(true);
                  }
                } else {
                  if (e.keyCode == ARROW_RIGHT) {
                    setIsPopoverOpen(true);
                  }
                }
              }}
              //iconAfter="navigate_next"
              {..._chevron}
            >
              {label}
            </MainButtonOption>
          </Popover>
        </ItemWrapper>
      </div>
      <span ref={splitSubitemsRef}></span>
    </div>
  );
};
