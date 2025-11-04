import React, { useState } from 'react';
import { useStyletron } from 'styletron-react';
import { Button } from '../../../Button';
import { copyButtonStyles } from './styles';
import { CustomCardHeaderProps } from './types';
import { Truncated } from '../../../Typography';

export const CustomCardHeader: React.FC<CustomCardHeaderProps> = ({
  headerTitleContent,
  headerSecondaryContent,
  headerActionButtons = null,
  copyText = '',
  size,
}) => {
  const [css] = useStyletron();
  const [copied, setCopied] = useState(false);

  const hiddenCopyBtn = css(copyButtonStyles) + ' copy-btn';

  const handleCopy = async () => {
    try {
      if (copyText) {
        await navigator.clipboard.writeText(copyText);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <div className={'d-flex flex-column gap-s pt-s pr-s pb-xs pl-s'}>
      <div className="d-flex justify-content-between align-items-center gap-s">
        <Truncated styles={size === 'compact' ? 'H5' : 'H6'} limitWidth className={`mb-0 overflow-hidden w-24-24`}>
          {headerTitleContent}
        </Truncated>

        <div id="action_group" className="d-flex align-items-center gap-s flex-shrink-0">
          <span className={hiddenCopyBtn}>
            <Button
              size={size}
              theme="tertiary-phantom"
              iconAfter={copied ? 'check' : 'content_copy'}
              onClick={handleCopy}
              overrides={{
                BaseButton: {
                  style: {
                    minWidth: undefined,
                    width: `var(--epods--button-${size}-height)`,
                  },
                },
              }}
            />
          </span>
          <div>{headerActionButtons}</div>
        </div>
      </div>

      <div className="c6 text-secondary">{headerSecondaryContent}</div>
    </div>
  );
};
