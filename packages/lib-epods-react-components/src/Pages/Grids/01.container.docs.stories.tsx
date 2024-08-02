import React from 'react';
import { Label } from '../../Components/Typography';
import { Button } from '../../Components/Button';
import { ButtonGroup } from '../../Components/Button-group';
import { Grid, CardExample } from './utils';
import { PlaceholderComponent } from '../../Utilities/utils/Storybook/Customs';
import { Header } from '../../Components/Header-next';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { Toggle } from '../../Components';

export default {
  title: 'CssFramework/Grid/Container',
  parameters: {
    docs: {
      page: () => (
        <div className="">
          <style>
            {`
						#docs-root .sbdocs.sbdocs-wrapper {
							padding: 0 !important;
						}
						#docs-root .sbdocs.sbdocs-content {
							max-width: none !important;
						}
                        .bd-example-border-utils [class^="border"] {
                            display: inline-block;
                            width: 50px;
                            height: 50px;
                            margin: 2px;
                            background-color: #f5f5f5;
                        }
						.p-steps-title {
							display: none !important;
						}
                        `}
          </style>
          <Primary />
        </div>
      ),
    },
  },
};

/* 
export const clickControl = (mode "checkbox" | "radio", selected: number[], index: number, setSelected: any) => {
	// TODO: check for setSelected type, should not be any
	if (index >= -1) {
		if (mode === 'checkbox') {
			if (!selected.includes(index)) {
				setSelected([...selected, index]);
			} else {
				setSelected(selected.filter(value => value !== index));
			}
		} else {
			setSelected(index);
		}
	}
}; */

export const Container = () => {
  const [selected, setSelected] = React.useState<any>([0]);
  const [selected2, setSelected2] = React.useState<any>([0]);
  const [selected3, setSelected3] = React.useState<any>([0]);
  const [container, setContainer] = React.useState<string>('container');

  const _containers = ['container', 'container-fluid', 'container-fixed'];

  const onClickHandle = (event: any, index: number) => {
    console.log(index);
    if (index >= -1) {
      setSelected(index);
      setContainer(_containers[index]);
    }
  };
  const onClickHandle2 = (event: any, index: number) => {
    console.log(index);
    if (index >= -1) {
      setSelected2(index);
    }
  };
  const onClickHandle3 = (event: any, index: number) => {
    console.log(index);
    if (index >= -1) {
      if (!selected3.includes(index)) {
        setSelected3([...selected3, index]);
      } else {
        setSelected3(selected3.filter((value) => value !== index));
      }
    }
  };
  return (
    <div className="vh-100 w-100 m-0 p-0 overflow-hidden bg-body text-primary d-flex flex-column">
      {/* <Header
				backgroundColor='var(--epods--color-bg)'
				zIndex={101}
				productName='CSS Grids'
				globalNavigation={true}
				className='mb-s'
				leftLayout={
					<>
						<Label className='ml-m mr-s'>Container: </Label>
						<ButtonGroup theme='toggle' onClick={onClickHandle} mode='radio' selected={selected}>
							<Button ellipsis>Default</Button>
							<Button ellipsis>Fluid</Button>
							<Button ellipsis>Fixed</Button>
						</ButtonGroup>
						<Label className='ml-m mr-s'>Layouts: </Label>
						<ButtonGroup theme='toggle' onClick={onClickHandle2} mode='radio' selected={selected2}>
							<Button ellipsis>Base grid</Button>
							<Button ellipsis>Subgrid</Button>
							<Button ellipsis>Subgrid no-gutter</Button>
						</ButtonGroup>
						<ButtonGroup theme='toggle' onClick={onClickHandle3} mode='checkbox' selected={selected3}>
							<Button ellipsis>Grid</Button>
							<Button ellipsis>Regions</Button>
							<Button ellipsis>Content</Button>
						</ButtonGroup>
					</>
				}
			/> */}

      <main role="main" data-themeswitcher="theme-switcher-control" className="m-0 p-0  flex-grow-1">
        <div className={`${container} h-100 position-relative`}>
          {selected3.includes(0) && <Grid />}
          <div
            className={`row position-relative h-100 align-content-start ${
              selected3.includes(0) && 'pt-xl'
            } ${selected3.includes(1) ? ' bg border rounded' : ''}`}
          >
            {selected2 == 0 && (
              <>
                <div className={`${!selected3.includes(2) ? 'd-none' : ''} col-xs-12 col-md-6 col-xl-4 mb-l`}>
                  <CardExample />
                </div>
                <div className={`${!selected3.includes(2) ? 'd-none' : ''} col-xs-12 col-md-6 col-xl-4 mb-l`}>
                  <CardExample />
                </div>
                <div className={`${!selected3.includes(2) ? 'd-none' : ''} col-xs-12 col-md-6 col-xl-4 mb-l`}>
                  <CardExample />
                </div>
              </>
            )}
            {(selected2 == 2 || selected2 == 1) && (
              <>
                <div className={`col-xs-3 d-md-block d-none h-100 `}>
                  <div className={`${!selected3.includes(2) ? 'd-none' : ''} mb-l`}>
                    <CardExample />
                  </div>
                  <div className={`${!selected3.includes(2) ? 'd-none' : ''} mb-l`}>
                    <CardExample />
                  </div>
                  <div className={`${!selected3.includes(2) ? 'd-none' : ''} mb-l`}>
                    <CardExample />
                  </div>
                </div>
                <div className={`col h-100  ${selected2 == 2 ? 'no-gutter' : ''}`}>
                  <div className="h-100 container-fluid position-relative">
                    {selected3.includes(0) && <Grid color="bg-warning" />}
                    <div
                      className={`row position-relative h-100 align-content-start ${
                        selected3.includes(0) && 'pt-xl'
                      } ${selected3.includes(1) ? ' pb-xl bg border rounded' : ''}`}
                    >
                      <div
                        className={`${
                          !selected3.includes(2) ? 'd-none' : ''
                        } order-1 order-xl-1 col-xs-12 col-md-6 col-xl-4 mb-l`}
                      >
                        <CardExample title="001" />
                      </div>
                      <div
                        className={`${
                          !selected3.includes(2) ? 'd-none' : ''
                        } order-2 order-xl-2 col-xs-12 col-md-6 col-xl-4 mb-l`}
                      >
                        <CardExample title="002" />
                      </div>
                      <div
                        className={`${
                          !selected3.includes(2) ? 'd-none' : ''
                        } order-5 order-xl-3 col-xs-12 col-md-6 col-xl-4 mb-l`}
                      >
                        <CardExample title="003" />
                      </div>
                      <div
                        className={`${
                          !selected3.includes(2) ? 'd-none' : ''
                        } order-4 order-xl-4 col-xs-12 col-md-6 col-xl-6 mb-l`}
                      >
                        <CardExample title="004" />
                      </div>
                      <div
                        className={`${
                          !selected3.includes(2) ? 'd-none' : ''
                        } order-3 order-xl-5 col-xs-12 col-md-6 col-xl-6 mb-l`}
                      >
                        <CardExample title="005" />
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};
