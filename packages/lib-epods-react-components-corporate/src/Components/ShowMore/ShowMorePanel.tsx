import { useStyletron } from '@epo/epods-react-components/lib/Themes';
import React, { useState } from 'react';
import { Button } from '../Button';
import { ShowMorePanelProps } from './types';

export const ShowMorePanel = ({ text, maxChars, extraChars = 0, textStyles = {}, isButton }: ShowMorePanelProps) => {
  const [charsToShow, setCharsToShow] = useState(maxChars);
  const [useCss] = useStyletron();

  const handleShowMore = () => {
    if (charsToShow >= text.length) {
      setCharsToShow(maxChars);
    } else {
      setCharsToShow((prevChars) => Math.min(prevChars + extraChars, text.length));
    }
  };

  const isTextTruncated = text.length > charsToShow;
  const displayedText = text.slice(0, charsToShow);
  const lastCharIndex =
    displayedText.lastIndexOf(' ') === displayedText.length - 1 ? displayedText.length - 1 : displayedText.length;

  return (
    <div>
      <span className={useCss({ marginRight: '8px', ...textStyles })}>
        {displayedText.slice(0, lastCharIndex)}
        {isTextTruncated ? '...' : ''}
      </span>
      {isButton ? (
        <div>
          <Button
            onClick={handleShowMore}
            overrides={{
              BaseButton: {
                style: () => ({
                  marginTop: '10px',
                  backgroundColor: 'var(--epods--color-corporate-cool-grey-87)',
                  padding: '6px 16px 7px 12px',
                }),
              },
            }}
            theme="minimal"
            iconBefore={charsToShow >= text.length ? 'remove' : 'add'}
          >
            {charsToShow >= text.length ? 'Show less' : 'Show more'}
          </Button>
        </div>
      ) : (
        <span
          onClick={handleShowMore}
          className={useCss({
            color: 'var(--epods--color-corporate-primary-blue-40)',
            fontWeight: '600',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            ...textStyles,
          })}
        >
          {charsToShow >= text.length ? 'Less' : 'More'}
        </span>
      )}
    </div>
  );
};
