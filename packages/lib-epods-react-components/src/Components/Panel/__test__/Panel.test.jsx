import React from 'react';
import { render, fireEvent, screen } from "@testing-library/react";

import { Panel } from "../";
import { wrappedWithTheme } from "../../../Utilities/test/test-utils";

describe('Panel component', () => {
  test('is rendered', () => {
    const PanelWithTheme = wrappedWithTheme(
        <Panel 
            data-testid="epo-panel"
            title={'Panel header'}
        >
            Panel body text
	    </Panel>
      );

    render(<PanelWithTheme />);
    expect(screen.getByTestId('epo-panel')).toHaveAttribute('aria-label', 'Panel information');
    expect(screen.getByText('Panel header')).toBeInTheDocument();
    expect(screen.getByText('Panel body text')).not.toBeInTheDocument();
  });

  test('is opened', () => {
    const PanelWithTheme = wrappedWithTheme(
        <Panel 
            data-testid="epo-panel"
            title={'Panel header'}
        >
            Panel body text
	    </Panel>
      );

    render(<PanelWithTheme />);
    expect(screen.getByTestId('epo-panel')).toHaveAttribute('aria-label', 'Panel information');
    expect(screen.getByText('Panel header')).toBeInTheDocument();
    expect(screen.getByText('Panel body text')).not.toBeInTheDocument();
    fireEvent.click(screen.getByTestId('epo-panel'));
    expect(screen.getByText('Panel body text')).toBeInTheDocument();
  });
  
})