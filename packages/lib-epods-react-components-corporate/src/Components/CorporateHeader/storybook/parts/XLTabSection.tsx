import React, { ReactElement } from 'react';
import { Button } from '../../../../Components/Button';
import { StorybookImageMock } from '../../../../Components/CardSubcomponents/StorybookImageMock';
import { useStyletron } from '../../../../Themes';

export const XLTabLeftSection: React.FC = (): ReactElement => {
  const [css] = useStyletron();
  return (
    <div
      className={css({
        display: 'flex',
        flexFlow: 'column',
        gap: 'var(--epods--space-inset-l)',
      })}
    >
      <div
        className={css({
          color: 'var(--epods--color-corporate-cool-grey-15)',
          display: 'flex',
          flexFlow: 'column',
          gap: 'var(--epods--space-inset-m)',
        })}
      >
        <h3
          className={css({
            marginTop: '0',
            marginBottom: '0',
          })}
        >
          Searching for patents
        </h3>
        <p
          className={css({
            marginTop: '0',
            marginBottom: '0',
          })}
        >
          Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore
          magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
        </p>
      </div>
      <div>
        <Button>Button</Button>
      </div>
    </div>
  );
};

export const XLTabRightSection: React.FC = (): ReactElement => {
  const [css] = useStyletron();
  return (
    <div className={css({ display: 'flex', flexDirection: 'column', gap: 'var(--epods--space-inset-xxs)' })}>
      <StorybookImageMock className={css({ aspectRatio: '3 / 1', width: '100%', maxHeight: '128px' })} />
      <p className={css({ marginTop: '0', marginBottom: '0' })}>Selected article</p>
    </div>
  );
};
