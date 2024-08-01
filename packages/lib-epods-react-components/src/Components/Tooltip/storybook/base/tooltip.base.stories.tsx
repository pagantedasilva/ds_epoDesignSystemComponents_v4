import React, { useState } from 'react';
import { StatefulTooltip } from '../TooltipDoc';
import { Link } from '../../../Link';
import { TooltipProps } from '../..';
import { getStorybookBaseTableConfig } from '../../../../Utilities/types/SharedProps';
import { Tooltip, StatelessTooltip } from '../..';

import { Textarea } from '../../../Textarea';
import { Button } from '../../../Button';
import { useStyletron } from '../../../../Themes';
import { FormControl } from '../../../Form-control';
import { StatefulTooltip as BaseTooltip } from '../../base';

export default {
  title: 'Overlays/Tooltip',
  component: StatefulTooltip,
  argsType: {
    ...getStorybookBaseTableConfig,
  },
  parameters: {
    docs: {
      description: {
        component: '',
      },
    },
  },
};

export const RefOverrides = () => {
  const myRef = React.createRef();
  const myIRef = React.createRef<HTMLInputElement>();
  const [value, setValue] = useState<any>('');

  const [css, theme] = useStyletron();

  const f = function (k: any, v: any) {
    return k && v && typeof v !== 'number' ? '' + v : v;
  };

  const text = 'User communication coming from the system or from another user, i.e., inbox message';

  return (
    <div>
      <div
        style={{
          padding: '16px',
          width: '500px',
        }}
      >
        <Tooltip
          ref={myRef}
          content="Tooltips display short messages."
          placement="left"
          overrides={{
            Inner: {
              style: {
                backgroundColor: 'purple',
              },
            },
            Arrow: {
              style: {
                backgroundColor: 'purple',
              },
            },
          }}
        >
          <Button>Open tooltip</Button>
        </Tooltip>
      </div>
      <div className="m-xl p-l border rounded">
        <Button className="mb-l" disabled>
          Press to get the REF
        </Button>
        <FormControl label="Ref result">
          <Textarea
            id="ref"
            readOnly
            value={'NO AVAILABLE IN STATEFULL COMPONENTS'}
            className={`mb-l ${css({ minHeight: '200px' })}`}
          ></Textarea>
        </FormControl>

        <FormControl label="Override">
          <Textarea
            id="override"
            readOnly
            className={css({ minHeight: '300px' })}
            value={JSON.stringify(
              {
                Inner: {
                  style: {
                    backgroundColor: 'purple',
                  },
                },
                Arrow: {
                  style: {
                    backgroundColor: 'purple',
                  },
                },
              },
              null,
              4
            )}
          ></Textarea>
        </FormControl>
      </div>
    </div>
  );
};

export const BaseComponent = (args: TooltipProps) => {
  return (
    <p className="pl-xl">
      <BaseTooltip content="Base component tooltip" placement="bottom">
        <Link tabIndex={0} href="#" target="_blank">
          Open
        </Link>
      </BaseTooltip>
    </p>
  );
};
