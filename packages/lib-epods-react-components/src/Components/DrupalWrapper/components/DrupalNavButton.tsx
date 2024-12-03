import { Button } from '../../Button';
import { useStyletron } from '../../../Themes';
import React from 'react';
import { BORDER_RADIUS_0 } from '../styles';
import { MIcon } from '../../Icon';

export const DrupalNavButton = ({ icon, label, isSelected = false, linkTo }) => {
  const [css] = useStyletron();

  const onClickHandler = () => {
    location.href = linkTo; //https://designsystem.internal.epo.org/about
  };

  return (
    <Button
      isSelected={isSelected}
      theme="minimal"
      className="w-100 d-block force-square-width-based text-center"
      onClick={onClickHandler}
      overrides={{
        BaseButton: {
          style: () => {
            return {
              ...BORDER_RADIUS_0,
              backgroundColor: isSelected
                ? 'var(--epods--color-text-button-secondary-active)'
                : 'var(--epods--color-bg)',
              color: isSelected
                ? 'var(--epods--color-text-inverted)'
                : 'var(--epods--color-text-button-secondary-active)',
              ':hover': {
                backgroundColor: 'var(--epods--color-text-button-secondary-active)',
                color: isSelected
                  ? 'var(--epods--color-text-button-secondary-active)'
                  : 'var(--epods--color-text-inverted)',
              },
            };
          },
        },
      }}
    >
      <div>
        <MIcon icon={icon} size="medium" />
        <div className={css({ fontSize: '9px', lineHeight: '1.2em', letterSpacing: '0.1em' })}>{label}</div>
      </div>
    </Button>
  );
};
