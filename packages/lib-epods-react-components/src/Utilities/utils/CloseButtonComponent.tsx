import React from 'react';
import { Button } from '../../Components/Button';
import { Tooltip } from '../../Components/Tooltip';
import { useStyletron } from '../../Themes';
import { paddingSize, CloseIcon } from './Theming';

const CloseIconButton = ({ onClick, color, matomoId }: any) => {
  const onKeyPress = (e: any) => {
    const enterOrSpace = e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar' || e.which === 13 || e.which === 32;
    if (enterOrSpace) {
      e.preventDefault();
      onClick(e);
    }
  };

  return (
    <Button
      onKeyPress={onKeyPress}
      onClick={onClick}
      theme="minimal"
      aria-label="Close"
      id={matomoId}
      overrides={{
        BaseButton: {
          style: {
            ...paddingSize('0', '0', '0', '0'),
            ':hover': { backgroundColor: 'transparent' },
            color: color || 'var(--epods--color-text-primary)',
            height: 'auto',
          },
        },
      }}
    >
      <CloseIcon size="var(--epods--closebutton-size)" />
    </Button>
  );
};

/**
 * Used in Feedback and Notification components
 */
export const CloseButtonComponent = ({ onClick, color, style = {}, disableClearTooltip = false, matomoId }: any) => {
  const [css] = useStyletron();

  return (
    <div className={css(style)}>
      {disableClearTooltip ? (
        <CloseIconButton onClick={onClick} color={color} matomoId={matomoId} />
      ) : (
        <Tooltip content="Close">
          <span>
            <CloseIconButton onClick={onClick} color={color} matomoId={matomoId} />
          </span>
        </Tooltip>
      )}
    </div>
  );
};
