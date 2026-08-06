import React from 'react';
import { useStyletron } from '../../../Themes';
import { Checkbox } from '../index';

export default {
  title: 'Forms/Checkbox',
  component: Checkbox,
};

export const Variants = () => {
  const [css] = useStyletron();

  return (
    <div
      className={css({
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 126px)',
        alignItems: 'center',
        columnGap: '24px',
      })}
    >
      {/* first row */}
      <div />
      <h6 className="display-h6 m-0">Default</h6>
      <h6 className="display-h6 m-0">Disabled</h6>
      <h6 className="display-h6 m-0">Error</h6>
      {/* second row */}
      <h6 className="display-h6 m-0">Unchecked</h6>
      <Checkbox>Checkbox Item</Checkbox>
      <Checkbox disabled>Checkbox Item</Checkbox>
      <Checkbox error>Checkbox Item</Checkbox>
      {/* third row */}
      <h6 className="display-h6 m-0">Checked</h6>
      <Checkbox checked>Checkbox Item</Checkbox>
      <Checkbox checked disabled>
        Checkbox Item
      </Checkbox>
      <Checkbox checked error>
        Checkbox Item
      </Checkbox>
      {/* forth row */}
      <h6 className="display-h6 m-0">Indeterminate</h6>
      <Checkbox isIndeterminate>Checkbox Item</Checkbox>
      <Checkbox disabled isIndeterminate>
        Checkbox Item
      </Checkbox>
      <Checkbox error isIndeterminate>
        Checkbox Item
      </Checkbox>
    </div>
  );
};
