import React, { FC } from 'react'
import { render, RenderOptions } from '@testing-library/react'
import { ThemeProvider } from 'my-ui-lib'
import { Theme } from '../../Themes/themeProvider/ThemeProvider';
import { Client as Styletron } from "styletron-engine-atomic";
import { Provider as StyletronProvider } from "styletron-react";

const engine = new Styletron({ prefix: "epo_" });

const AllTheProviders: FC = ({ children }) => {
  return (
    <StyletronProvider value={engine}>
      {children}
    </StyletronProvider>
  )
}

const customRender = (
  ui: ReactElement,
  options?: Omit<RenderOptions, 'queries'>
) => render(ui, { wrapper: AllTheProviders, ...options })

export * from '@testing-library/react'

export { customRender as render }