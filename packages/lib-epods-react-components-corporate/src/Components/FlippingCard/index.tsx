import { useStyletron } from '@epo/epods-react-components/lib/Themes';
import React, { createContext, ForwardedRef, useContext, useMemo, useState } from 'react';
import { Button } from '../Button';
import {
  cardBackStyles,
  cardPositioningStyles,
  closeButtonStyle,
  flipButtonStyle,
  overlayRootStyles,
  overlayTitleStyles,
  rootFlip,
  rootInnerStyles,
  rootStyles,
} from './styles';
import { FlippingCardStandardProps } from './types';

const FlippedContext = createContext<{
  isFlipped: boolean;
  setIsFlipped: React.Dispatch<React.SetStateAction<boolean>>;
} | null>(null);

export const FlippingCard = React.forwardRef((props: FlippingCardStandardProps, ref: ForwardedRef<HTMLElement>) => {
  const { children, className = '', overrides, ...rest } = props;
  const [css] = useStyletron();
  const [isFlipped, setIsFlipped] = useState(false);

  const value = useMemo(() => ({ isFlipped, setIsFlipped }), [isFlipped]);

  return (
    <div className={`${className} ${css({ ...rootStyles, ...overrides?.style })}`} {...rest} ref={ref}>
      <div
        className={`${css({
          ...rootInnerStyles,
          ...overrides?.style,
          ...(isFlipped && rootFlip),
        })}`}
      >
        <FlippedContext.Provider value={value}>{children}</FlippedContext.Provider>
      </div>
    </div>
  );
});

const createFlippingCardSubcomponent = (styles: object) => {
  return React.forwardRef((props: FlippingCardStandardProps, ref: ForwardedRef<HTMLElement>) => {
    const { children, className = '', overrides, ...rest } = props;
    const [css] = useStyletron();

    return (
      <div className={`${className} ${css({ ...styles, ...overrides?.style })}`} {...rest} ref={ref}>
        {children}
      </div>
    );
  });
};

export const FlippingCardOverlay = React.forwardRef(
  (props: FlippingCardStandardProps, ref: ForwardedRef<HTMLElement>) => {
    const { children, className = '', overrides, ...rest } = props;
    const [css] = useStyletron();
    const context = useContext(FlippedContext);

    if (!context) {
      throw new Error('FlippingCardOverlay must be used within a FlippingCard');
    }

    const { setIsFlipped } = context;

    return (
      <div className={`${className} ${css({ ...overlayRootStyles, ...overrides?.style })}`} {...rest} ref={ref}>
        {children}
        <Button
          className={css({ ...flipButtonStyle, ...overrides?.style })}
          iconBefore="flip"
          onlyIcon
          theme="inverted"
          shape="circular"
          onClick={() => setIsFlipped((prevState) => !prevState)}
          focusInset={true}
        />
      </div>
    );
  }
);

export const FlippingCardBack = React.forwardRef((props: FlippingCardStandardProps, ref: ForwardedRef<HTMLElement>) => {
  const { children, className = '', overrides, ...rest } = props;
  const [css] = useStyletron();

  const context = useContext(FlippedContext);

  if (!context) {
    throw new Error('FlippingCardBack must be used within a FlippingCard');
  }

  const { setIsFlipped } = context;

  return (
    <div
      className={`${className} ${css({
        ...cardPositioningStyles,
        ...cardBackStyles,
        ...overrides?.style,
      })}`}
      {...rest}
      ref={ref}
    >
      <Button
        className={css({ ...closeButtonStyle, ...overrides?.style })}
        iconBefore="close"
        onlyIcon
        theme="minimal"
        shape="circular"
        onClick={() => setIsFlipped((prevState) => !prevState)}
        focusInset={true}
      />
      {children}
    </div>
  );
});

export const FlippingCardOverlayTitle = createFlippingCardSubcomponent(overlayTitleStyles);
export const FlippingCardFront = createFlippingCardSubcomponent(cardPositioningStyles);
