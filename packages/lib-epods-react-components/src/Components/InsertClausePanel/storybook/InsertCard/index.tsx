import React, { useState, useEffect, useRef } from 'react';
import { Card } from '../../../Card';
import { Button } from '../../../Button';
import { InsertCardProps } from './types';
import { overrides as customOverrides } from './overrides';
import { useStyletron } from 'styletron-react';
import { expandButtonStyles, expandButtonFadeBG, innerContentWrapper, outContentWrapper } from './styles';

export const InsertCard = React.forwardRef((props: InsertCardProps, ref) => {
  const {
    size = 'compact',
    headerSecondaryContent,
    headerTitleContent,
    headerActionButtons,
    children,
    footer,
    onKeyDown,
    //determines if card and it's children can be focusable
    focusable = true,
    tabIndex = 0,
    ...rest
  } = props;

  const [css] = useStyletron();

  const [expanded, setExpanded] = useState(false);
  const [contentForCopy, setContentForCopy] = useState('');

  const contentRef = useRef<HTMLDivElement | null>(null);
  const [showExpandButton, setShowExpandButton] = useState(false);

  useEffect(() => {
    if (!contentRef.current) return;

    const el = contentRef.current;

    const lineHeight = Number.parseFloat(getComputedStyle(el)?.lineHeight || '0');
    const contentHeight = el.scrollHeight;

    setShowExpandButton(contentHeight > lineHeight * 3);
  }, [children, size]);

  //copy text form children
  const extractText = (children: React.ReactNode): string => {
    if (typeof children === 'string' || typeof children === 'number') return children.toString();
    if (Array.isArray(children)) return children.map(extractText).join('');
    if (React.isValidElement(children)) return extractText((children as React.ReactElement).props.children);
    return '';
  };

  useEffect(() => setContentForCopy(extractText(children)), [children]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    //  to invoke from prop
    if (onKeyDown) {
      onKeyDown(e);
      if (e.defaultPrevented) return;
    }
    // needed to support expand card only if we click on card itselt
    if (e.target !== e.currentTarget) return;

    if (showExpandButton && e.key === ' ') {
      e.preventDefault();
      setExpanded((prev) => !prev);
      return;
    }
    // //shortcut to copy the content
    // if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'c') {
    //   e.preventDefault();
    //   if (contentForCopy.trim().length > 0) {
    //     navigator.clipboard.writeText(contentForCopy);
    //     const originalTitle = document.title;
    //     document.title = 'Copied!';
    //     setTimeout(() => (document.title = originalTitle), 1000);
    //   }
    //   return;
    // }
  };

  return (
    <Card
      ref={ref}
      {...rest}
      hideSeparator
      aria-labelledby="card-title header-secondary-content"
      role="group"
      onKeyDown={handleKeyDown}
      overrides={customOverrides(
        size,
        contentForCopy,
        headerSecondaryContent,
        headerTitleContent,
        headerActionButtons,
        focusable,
        tabIndex
      )}
    >
      <div className={css({ position: 'relative' })}>
        <div className={css(outContentWrapper(expanded, size))}>
          <div id="card-main-content" ref={contentRef} className={css(innerContentWrapper(size))}>
            {children}
          </div>
        </div>

        {!expanded && showExpandButton && <div className={css(expandButtonFadeBG(size))} />}

        {showExpandButton && (
          <Button
            className={css(expandButtonStyles)}
            size="mini"
            theme="tertiary-phantom"
            iconBefore={expanded ? 'arrow_drop_up' : 'arrow_drop_down'}
            onClick={() => setExpanded(!expanded)}
            aria-expanded={expanded}
            aria-controls="card-main-content"
          >
            {expanded ? 'Show less' : 'Show more'}
          </Button>
        )}
      </div>

      <div id="footer" className="pt-s">
        {footer}
      </div>
    </Card>
  );
});
