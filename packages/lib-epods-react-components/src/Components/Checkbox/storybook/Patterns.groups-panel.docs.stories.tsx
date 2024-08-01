import React, { useState } from 'react';
import { useStyletron } from '../../../Themes';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary } from '@storybook/addon-docs';
import { Checkbox } from '..';
import { StatefulPanel } from '../../Panel';

export default {
  title: 'Forms/Checkbox/Patterns/Nested Groups With Panels',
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
        code: `const NestedGroupsWithPanels = () => {
	const [checkA, setCheckA] = useState(false);
	const [checkB, setCheckB] = useState(true);

	const [css] = useStyletron();

	return (
		<div style={{ width: '400px' }}>
			<StatefulPanel
				hideSeparator
				hideShadow
				hideBorder
				size="mini"
				initialState={{ expanded: true }}
				title={
					<div
						className="w-100"
						onClick={e => {
							e.stopPropagation();
						}}
						onKeyDown={e => {
							e.stopPropagation();
						}}
					>
						<Checkbox
							className={css({ width: 'calc(100% - 20px)' })}
							aria-label="Checkbox label"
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
					</div>
				}
			>
				<div className="pl-s ml-l">
					<Checkbox
						className="mb-xs"
						aria-label="Checkbox label"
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
						checked={checkB}
						onChange={(e) => {
							const target = e.target as HTMLInputElement;
							setCheckB(target.checked);
						}}
					>
						Second subcheckbox
					</Checkbox>
				</div>
				<div className="ml-l">
					<StatefulPanel
						hideSeparator
						hideShadow
						hideBorder
						size="mini"
						initialState={{ expanded: true }}
						title={
							<div
								className="w-100"
								onClick={e => {
									e.stopPropagation();
								}}
								onKeyDown={e => {
									e.stopPropagation();
								}}
							>
								<Checkbox
									className={css({ width: 'calc(100% - 20px)' })}
									aria-label="Checkbox label"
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
							</div>
						}
					>
						<div className="pl-s ml-l">
							<Checkbox
								className="mb-xs"
								aria-label="Checkbox label"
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
								checked={checkB}
								onChange={(e) => {
									const target = e.target as HTMLInputElement;
									setCheckB(target.checked);
								}}
							>
								Second subcheckbox
							</Checkbox>
						</div>
					</StatefulPanel>
				</div>
			</StatefulPanel>
		</div>
	);
};`,
      },
    },
  },
};

export const NestedGroupsWithPanels = () => {
  const [checkA, setCheckA] = useState(false);
  const [checkB, setCheckB] = useState(true);

  const [css] = useStyletron();

  return (
    <div style={{ width: '400px' }}>
      <StatefulPanel
        hideSeparator
        hideShadow
        hideBorder
        size="mini"
        initialState={{ expanded: true }}
        title={
          <div
            className="w-100"
            onClick={(e) => {
              e.stopPropagation();
            }}
            onKeyDown={(e) => {
              e.stopPropagation();
            }}
          >
            <Checkbox
              className={css({ width: 'calc(100% - 20px)' })}
              aria-label="Checkbox label"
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
          </div>
        }
      >
        <div className="pl-s ml-l">
          <Checkbox
            className="mb-xs"
            aria-label="Checkbox label"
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
            checked={checkB}
            onChange={(e) => {
              const target = e.target as HTMLInputElement;
              setCheckB(target.checked);
            }}
          >
            Second subcheckbox
          </Checkbox>
        </div>
        <div className="ml-l">
          <StatefulPanel
            hideSeparator
            hideShadow
            hideBorder
            size="mini"
            initialState={{ expanded: true }}
            title={
              <div
                className="w-100"
                onClick={(e) => {
                  e.stopPropagation();
                }}
                onKeyDown={(e) => {
                  e.stopPropagation();
                }}
              >
                <Checkbox
                  className={css({ width: 'calc(100% - 20px)' })}
                  aria-label="Checkbox label"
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
              </div>
            }
          >
            <div className="pl-s ml-l">
              <Checkbox
                className="mb-xs"
                aria-label="Checkbox label"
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
                checked={checkB}
                onChange={(e) => {
                  const target = e.target as HTMLInputElement;
                  setCheckB(target.checked);
                }}
              >
                Second subcheckbox
              </Checkbox>
            </div>
          </StatefulPanel>
        </div>
      </StatefulPanel>
    </div>
  );
};
