import React, { useContext, useRef, useState } from 'react';
import { TabsContext } from '../TabsAdvanced';
import { useStyletron } from 'baseui';
import { Button } from '../../../../Button';
import * as meta from '../../../../../meta-data.json';

const linkTestId = 'add-new-session';

export const NewTab = () => {
  const tabsContext = useContext(TabsContext);
  const {
    createTab,
    allowCreate,
    customCreate,
  } = tabsContext || {};

  const [css] = useStyletron();

  const handleCreateSession = () => {
    if (allowCreate && createTab) {
      createTab();
    }
  };

  return (
    <>
      {(allowCreate || customCreate) && (
        <div
          className={css({
            flex: '0 0 auto',
            paddingLeft: '8px',
            pointerEvents: 'all',
            backgroundColor: 'var(--epods--color-bg)',
          })}
          data-epo={`epo-tabs-session-new-tab-${meta.version}`}
        >
          {customCreate || (
            <div
              className={css({
                position: 'relative',
                userSelect: 'none',
                height: '100%',
                display: 'flex',
                alignItems: 'center',
              })}
              data-testid={`${linkTestId}-link-container`}
            >
              <Button
                theme="tertiary-phantom"
                data-testid={`${linkTestId}-link`}
                onClick={() => handleCreateSession()}
                iconBefore="add"
              >
                New tab
              </Button>
            </div>
          )}
        </div>
      )}
    </>
  );
};
