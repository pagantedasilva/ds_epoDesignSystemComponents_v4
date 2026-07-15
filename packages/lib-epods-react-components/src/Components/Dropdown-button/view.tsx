import { mergeOverrides, useStyletron } from 'baseui';
import { PLACEMENT } from 'baseui/popover';
import React from 'react';
import { Button } from '../Button';
import { List } from '../List';
import { Popover } from '../Popover';
import { overrides as customOverrides, popoverOverrides as customPopoverOverrides } from './overrides';
import { IDummyProps } from './types';
import meta from '../../meta-data.json';

const PopoverContent = (props: IDummyProps, setOpen, closeDropdownButton) => {
  return props.nestedComponent ? (
    props.nestedComponent
  ) : (
    <List
      size={props.size}
      multiselect={props.multiselect}
      items={props.items}
      styleListContainer={props.styleListContainer}
      isCustom={props.isCustomSizeList}
      onItemSelect={(item) => {
        item.event.stopPropagation();

        if (!props.multiselect) {
          setOpen(false);

          props?.onClose?.();
        }

        if (props.onItemSelect) {
          props.onItemSelect(item);
        }
      }}
      overrides={mergeOverrides(
        customOverrides({
          props,
          onClickOutside: closeDropdownButton,
          onCloseList: closeDropdownButton,
        }),
        props.popoverListOverrides
      )}
    />
  );
};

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
    buttonGroupShape,
    callToClose,
    className,
    buttonClassName,
    overrides,
    popoverPlacement = PLACEMENT.bottomLeft,
    shape,
    nestedComponent,
    size,
    onKeyDown,
    iconChevron = 'keyboard_arrow_down',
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
    onClick,
    buttonOverrides,
    testId = `epo-dropdownpanel`,
    focusInset,
    stopPropagation,
    ...rest
  } = props;

  const _icon: { iconBefore?: string } = icon ? { iconBefore: icon } : {};
  const buttonRef = React.createRef<HTMLDivElement>();
  const [css] = useStyletron();
  const hiddenRef = React.createRef<HTMLDivElement>();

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
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setOpen(true);
      onOpenCallback?.();
    }
    onKeyDown?.(e);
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

  const handlePopoverClick = (event: React.SyntheticEvent) => {
    if (stopPropagation) {
      event.stopPropagation();
    }

    const _getOpen = !isOpen;
    setOpen(!isOpen);
    _getOpen ? onOpenCallback?.() : onClose?.();
  };

  const spanRef = React.useRef<HTMLSpanElement>(null);
  const [isOpen, setOpen] = React.useState(false);
  const [buttonWidth, setButtonWidth] = React.useState<number>(0);
  const [wasLoading, setWasLoading] = React.useState<boolean>(!!props.isLoading);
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

  const chevronIconLookup = {
    string: iconChevron,
    boolean: iconChevron ? 'keyboard_arrow_down' : undefined,
  };
  const chevronIcon = chevronIconLookup[typeof iconChevron];

  const hiddenRender = () => (
    <div
      data-testid={testId}
      ref={hiddenRef}
      className={`${props.className} ${css({ display: 'inline-flex' })}`}
      {...props.rootProps}
      {...{
        'data-epo': `${testId}-${meta.version}`,
        part: `${testId}-${meta.version}`,
      }}
      style={{ visibility: 'hidden', position: 'absolute', top: -9999, left: -9999 }}
    >
      <Popover
        focusLock
        placement={popoverPlacement}
        mountNode={popoverMountNode || spanRef.current || undefined}
        ignoreBoundary={ignoreBoundary}
        showArrow={showArrow}
        isOpen={isOpen}
        onClick={handlePopoverClick}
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
        content={PopoverContent(props, setOpen, closeDropdownButton)}
        overrides={popoverOverrides ? mergeOverrides(customPopoverOverrides, popoverOverrides) : customPopoverOverrides}
        {...popoverProps}
      >
        <Button
          disabled={disabled}
          iconAfter={chevronIcon}
          onClick={(e) => {
            if (onClick) onClick(e);
          }}
          {..._icon}
          {...rest}
          isLoading={false}
          overrides={buttonOverrides}
          size={size}
          isSelected={isOpen}
          shape={buttonGroupShape || shape}
          className={`${buttonClassName}`}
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

  /**
   * Overrides style while loding to prevent button to resize (Bug: BaseWeb 13.0)
   */
  React.useEffect(() => {
    setButtonWidth(wasLoading ? hiddenRef?.current?.offsetWidth || 0 : buttonRef?.current?.offsetWidth || 0);
  }, [hiddenRef?.current, buttonRef?.current]);

  React.useEffect(() => {
    if (!props.isLoading) {
      setWasLoading(false);
    }
  }, [props.isLoading]);

  return (
    <>
      <div
        data-testid={testId}
        ref={buttonRef}
        className={`${props.className} ${css({ display: 'inline-flex' })}`}
        {...props.rootProps}
        {...{
          'data-epo': `epo-dropdownpanel-${meta.version}`,
          part: `epo-dropdownpanel-${meta.version}`,
        }}
      >
        <Popover
          focusLock
          placement={popoverPlacement}
          mountNode={popoverMountNode || spanRef.current || undefined}
          ignoreBoundary={ignoreBoundary}
          showArrow={showArrow}
          isOpen={isOpen}
          onClick={() => {
            const isControlled = 'isPopoverOpen' in props;
            const nextOpen = isControlled ? isPopoverOpen : !isOpen;
            const didOpen = !isOpen && nextOpen;
            const didClose = isOpen && !nextOpen;

            setOpen(nextOpen);
            if (didOpen) onOpenCallback?.();
            if (didClose) onClose?.();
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
          content={PopoverContent(props, setOpen, closeDropdownButton)}
          overrides={
            popoverOverrides ? mergeOverrides(customPopoverOverrides, popoverOverrides) : customPopoverOverrides
          }
          {...popoverProps}
        >
          <Button
            disabled={disabled}
            iconAfter={chevronIcon}
            onClick={(e) => {
              if (onClick) onClick(e);
            }}
            style={props.isLoading ? { width: `${buttonWidth}` } : {}}
            {..._icon}
            {...rest}
            overrides={buttonOverrides}
            size={size}
            isSelected={isOpen}
            shape={buttonGroupShape || shape}
            className={`${buttonClassName} ${css(
              props.isLoading ? { width: `${buttonWidth}px !important`, display: 'block' } : {}
            )}`}
            onKeyDown={onKeyDownHandler}
            type={type}
          >
            {children || (icon && ' ')}
          </Button>
        </Popover>
        <span ref={spanRef}></span>
      </div>
      {wasLoading &&
        props.isLoading /**
         * This will be rendered only the first time we render the button with isLoading = true
         * This will be a hidden JSX element.
         * When isLoading changes to false, this will never render again.
         * This is for knowing the width the final button will have.
         */ &&
        hiddenRender()}
    </>
  );
});
