import React from 'react';

import { Button } from '../../Button';
import { PanelFooter, Panel } from '..';
import { PlaceholderComponent, playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary } from '@storybook/addon-docs/blocks';
import { Link } from '../../Link';
import { MIcon } from '../../Icon';
import { Badge } from '../../Badge';
import { relative } from 'path';

export default {
  title: 'Information/Panel/Variants/Overlay',
  component: Panel,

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
        code: `export const Example = () => {
	const [status, setStatus] = React.useState(false);
	const handleClick = (e: Event & KeyboardEvent) => {
		var code = e.key !== undefined ? e.key : e.keyCode !== undefined ? e.keyCode : undefined;
		if (e.type == 'keydown') {
			if (code == ' ' || code == 'Enter') {
				setStatus(!status);
			}
		} else {
			setStatus(!status);
		}
	};
	return (
		<div
			className="p-m my-0"
			style={{ height: '300px', width: '500px' }}
		>
			<Panel title="Panel header"
				expanded={status}
				onClick={(e: any) => handleClick(e)}
				onKeyDown={(e: any) => handleClick(e)}>
				<PlaceholderComponent className="mt-0 mb-0" />
				<PanelFooter>
					<Link as="button" onClick={() => null} disabled>
						Link as button
					</Link>
					<div>
						<Button theme="secondary" className="mr-s" disabled>Button</Button>
						<Button onClick={(e: any) => handleClick(e)}>Close</Button>
					</div>
				</PanelFooter>
			</Panel>
		</div>
	);
};`,
      },
    },
  },
};

export const Overlay = () => {
  const [status, setStatus] = React.useState(false);
  const handleClick = (e: Event & KeyboardEvent) => {
    var code = e.key !== undefined ? e.key : e.keyCode !== undefined ? e.keyCode : undefined;
    if (e.type == 'keydown') {
      if (code == ' ' || code == 'Enter') {
        setStatus(!status);
      }
    } else {
      setStatus(!status);
    }
  };
  return (
    <div className="p-m my-0" style={{ height: '250px', width: '500px' }}>
      {/* <Panel title="Panel header"
				expanded={status}
				onClick={(e: any) => handleClick(e)}
				onKeyDown={(e: any) => handleClick(e)}
				overrides={{
					PanelContainer: {
						style: {
							position: 'relative'
						}
					},
					ContentAnimationContainer: {
						style: {
							position: 'absolute',
							width: 'calc(100% + 2px)',
							borderColor: 'var(--epods--color-border-light)',
							borderWidth: '0 1px 1px',
							borderStyle: 'solid',
							background: 'white',
							boxShadow: 'rgb(94 124 143 / 15%) 0px 2px 4px',
							marginLeft: '-1px'
						}
					},

				}}>
				<PlaceholderComponent className="mt-0 mb-0" />
				<PanelFooter>
					<Link as="button" onClick={() => null}>
						Link as button
					</Link>
					<div>
						<Button theme="secondary" className="mr-s" disabled>Button</Button>
						<Button onClick={(e: any) => handleClick(e)}>Close</Button>
					</div>
				</PanelFooter>
			</Panel> */}

      <div
        style={{
          background: 'lightgray',
          width: '600px',
          height: '55px',
          overflow: 'visible',
          zIndex: 2,
          position: 'relative',
        }}
      >
        <div style={{ width: '300px', marginLeft: '50px' }}>
          <Panel
            title="Panel header"
            expanded={status}
            onClick={(e: any) => handleClick(e)}
            onKeyDown={(e: any) => handleClick(e)}
          >
            <PlaceholderComponent className="mt-0 mb-0" />
            <PanelFooter>
              <Link as="button" onClick={() => null}>
                Link as button
              </Link>
              <div>
                <Button theme="secondary" className="mr-s" disabled>
                  Button
                </Button>
                <Button onClick={(e: any) => handleClick(e)}>Close</Button>
              </div>
            </PanelFooter>
          </Panel>
        </div>
      </div>
      <div style={{ position: 'relative', zIndex: 1 }}>
        <p>Some content after the Panel</p>
      </div>
    </div>
  );
};
