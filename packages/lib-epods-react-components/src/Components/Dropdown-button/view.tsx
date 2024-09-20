import React from 'react';
import { PLACEMENT } from 'baseui/popover';
import { IDummyProps } from './types';
import { Button } from '../Button';
import { overrides as customOverrides, popoverOverrides as customPopoverOverrides } from './overrides';
import { List } from '../List';
import { useStyletron } from 'baseui';
import { Popover } from '../Popover';
import { mergeOverrides } from 'baseui';

import * as meta from '../../meta-data.json';

export const View = React.forwardRef((props: IDummyProps, ref: any) => {
  const {
    items = [],
    onItemSelect,
    styleListContainer = {
      width: '300px',
    },
    icon,
    disabled = false,
    multiselect,
    children,
    buttongroupShape,
    className,
    buttonClassName,
    overrides,
    popoverPlacement = PLACEMENT.bottomLeft,
    shape,
    nestedComponent,
    size,
    onKeyDown,
    iconChevron = 'keyboard_arrow_down',
    callToClose,
    closeOnScroll,
    ignoreBoundary,
    onClose,
    isCustomSizeList = false,
    type = 'button',
    popoverOverrides,
    popoverMountNode,
    showArrow = false,
    popoverListOverrides = {},
    popoverProps,
    isPopoverOpen = false,
    onOpenCallback,
    buttonOverrides,
    focusInset,
    testId = `epo-dropdownpanel`,
    ...rest
  } = props;

  const _icon: { iconBefore?: any } = icon ? { iconBefore: icon } : {}; //TODO: review types
  const buttonRef = React.createRef<HTMLDivElement>();
  const [css] = useStyletron();

  // The component instance will be extended
  // with whatever you return from the callback passed
  // as the second argument
  React.useImperativeHandle(ref, () => ({
    setClose() {
      setOpen(false);
      if (onClose) {
        onClose();
      }
    },
  }));

  const onKeyDownHandler = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setOpen(true);
        onOpenCallback && onOpenCallback()
        break;
    }
    onKeyDown && onKeyDown(e);
  };

  const closeDropdownButton = () => {
    setOpen(false);
    if (onClose) {
      onClose();
    }
  };

  const handleScroll = React.useCallback(() => {
    if (closeOnScroll) {
      setOpen(false);
      if (onClose) {
        onClose();
      }
    }
  }, [closeOnScroll]);

  const spanRef = React.useRef<any>(null);
  const [isOpen, setOpen] = React.useState(false);
  const [isPrevPopoverOpen, setIsPrevPopoverOpen] = React.useState(isPopoverOpen);

  if (isPopoverOpen !== isPrevPopoverOpen) {
    setOpen(isPopoverOpen);
    setIsPrevPopoverOpen(isPopoverOpen);
  }

  React.useEffect(() => {
    setOpen(false);
  }, [callToClose]);

  React.useEffect(() => {
    if (window.self === closeOnScroll) {
      window.addEventListener('scroll', handleScroll);
    } else if (closeOnScroll === 'all' || closeOnScroll === true) {
      document.addEventListener('scroll', handleScroll, true);
    } else {
      closeOnScroll?.current?.addEventListener('scroll', handleScroll, true);
    }
  }, [closeOnScroll, handleScroll]);

  React.useEffect(() => {
    return () => {
      // Anything in here is fired on component unmount.
      if (window.self === closeOnScroll) {
        window.removeEventListener('scroll', handleScroll);
      } else if (closeOnScroll === 'all' || closeOnScroll === true) {
        document.removeEventListener('scroll', handleScroll, true);
      } else {
        closeOnScroll?.current?.removeEventListener('scroll', handleScroll, true);
      }
    };
  }, [closeOnScroll, handleScroll]);

  return (
    <div
      data-testid={testId}
      ref={buttonRef}
      className={`${props.className} ${css({ display: 'inline-flex' })}`}
      {...props.rootProps}
      {...{
        'data-epo': `${testId}-${meta.version}`,
        part: `${testId}-${meta.version}`,
      }}
    >
      <Popover
        focusLock
        placement={popoverPlacement}
        mountNode={popoverMountNode || spanRef.current}
        ignoreBoundary={ignoreBoundary}
        showArrow={showArrow}
        isOpen={isOpen}
        onClick={(event) => {
          const _getOpen = !isOpen;
          setOpen(!isOpen);
          _getOpen && onOpenCallback && onOpenCallback();
        }}
        onClickOutside={() => {
          closeDropdownButton();
        }}
        onEsc={() => {
          setOpen(false);
          if (onClose) {
            onClose();
          }
        }}
        inverted
        content={() =>
          !props.nestedComponent ? (
            <List
              hideFocusRing
              size={props.size as any}
              multiselect={multiselect}
              items={items}
              styleListContainer={styleListContainer}
              isCustom={isCustomSizeList}
              onItemSelect={(item: any) => {
                item.event.stopPropagation();

                if (!multiselect) {
                  setOpen(false);
                }

                if (onItemSelect) {
                  onItemSelect(item);
                }
              }}
              overrides={mergeOverrides(
                customOverrides({
                  props,
                  onClickOutside: closeDropdownButton,
                  onCloseList: closeDropdownButton,
                }) as any,
                popoverListOverrides as any
              )}
            />
          ) : (
            nestedComponent
          )
        }
        overrides={
          popoverOverrides
            ? mergeOverrides(customPopoverOverrides as any, popoverOverrides as any)
            : customPopoverOverrides
        }
        {...popoverProps}
      >
        <Button
          disabled={disabled}
          iconAfter={
            typeof iconChevron == 'string'
              ? (iconChevron as string)
              : iconChevron === true
                ? 'keyboard_arrow_down'
                : undefined
          }
          {..._icon}
          {...rest}
          overrides={buttonOverrides}
          size={size}
          isSelected={isOpen}
          shape={buttongroupShape || shape}
          className={buttonClassName}
          onKeyDown={onKeyDownHandler}
          type={type}
          focusInset={focusInset}
        >
          {children || (icon && ' ')}
        </Button>
      </Popover>
      <span ref={spanRef}></span>
    </div>
  );
});
