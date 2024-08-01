import React, { useState } from 'react';
import { useStyletron } from '../../../Themes';
import { FormControlFieldset } from '../../Form-control';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary } from '@storybook/addon-docs';
import { Checkbox } from '..';

export default {
  title: 'Forms/Checkbox/Patterns/Nested Groups',
  component: Checkbox,
  parameters: {
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
        </div>
      ),
      source: {
        type: 'code',
        code: `const NestedGroups = () => {
	const [checkA, setCheckA] = useState(false);
	const [checkB, setCheckB] = useState(true);

	const [css] = useStyletron();

	const placement = () => {
		return { paddingLeft: 'var(--epods--space-inset-l)' };
	};

	return (
		<>
			<FormControlFieldset label="Default:" className="d-inline-block m-s">
				<div style={{ width: 500px }} className="resizable">
					<Checkbox
						aria-label="Checkbox label"
						description={'Optional text'}
						onChange={(e) => {
							const target = e.target as HTMLInputElement;
							setCheckA(target.checked);
							setCheckB(target.checked);
						}}
						isIndeterminate={checkA || checkB}
						checked={checkA && checkB}
					>
						Indeterminate checkbox if not all subcheckboxes are checked
					</Checkbox>
					<div style={{ ...placement() }}>
						<Checkbox
							aria-label="Checkbox label"
							description={'Optional text'}
							checked={checkA}
							onChange={(e) => {
								const target = e.target as HTMLInputElement;
								setCheckA(target.checked);
							}}
						>
							First subcheckbox
						</Checkbox>
						<Checkbox
							aria-label="Checkbox label"
							description={'Optional text'}
							checked={checkB}
							onChange={(e) => {
								const target = e.target as HTMLInputElement;
								setCheckB(target.checked);
							}}
						>
							Second subcheckbox
						</Checkbox>
					</div>
				</div>
			</FormControlFieldset>
		</>
	);
};`,
      },
    },
  },
};

export const NestedGroups = () => {
  const [checkA, setCheckA] = useState(false);
  const [checkB, setCheckB] = useState(true);

  const [css] = useStyletron();

  const placement = () => {
    return { paddingLeft: 'var(--epods--space-inset-l)' };
  };

  return (
    <>
      <FormControlFieldset label="Default:" className="d-inline-block m-s">
        <div className={`${css({ width: '500px' })} resizable`}>
          <Checkbox
            aria-label="Checkbox label"
            description={'Optional text'}
            onChange={(e) => {
              const target = e.target as HTMLInputElement;
              setCheckA(target.checked);
              setCheckB(target.checked);
            }}
            isIndeterminate={checkA || checkB}
            checked={checkA && checkB}
          >
            Indeterminate checkbox if not all subcheckboxes are checked
          </Checkbox>
          <div style={{ ...placement() }}>
            <Checkbox
              aria-label="Checkbox label"
              description={'Optional text'}
              checked={checkA}
              onChange={(e) => {
                const target = e.target as HTMLInputElement;
                setCheckA(target.checked);
              }}
            >
              First subcheckbox
            </Checkbox>
            <Checkbox
              aria-label="Checkbox label"
              description={'Optional text'}
              checked={checkB}
              onChange={(e) => {
                const target = e.target as HTMLInputElement;
                setCheckB(target.checked);
              }}
            >
              Second subcheckbox
            </Checkbox>
          </div>
        </div>
      </FormControlFieldset>
    </>
  );
};
