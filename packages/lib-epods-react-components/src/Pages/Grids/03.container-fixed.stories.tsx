import React from 'react';
import { Grid, CardExample } from './utils'

export default {
	title: 'CssFramework/Grid/Container Fixed',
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
                        `}
					</style>
					<ContainerFixed />
				</div>
			),
		},
	},
};

export const ContainerFixed = () => {

	return (
		<main role="main" data-themeswitcher="theme-switcher-control" className="vh-100 w-100 m-0 p-0 overflow-hidden bg-body text-primary">
			<div className="h-100 container-fixed position-relative">
				<Grid />
				<div className="row position-relative pt-xl">
					<div className="col-xs-4">
						<CardExample />
					</div>
					<div className="col-xs-4">
						<CardExample />
					</div>
					<div className="col-xs-4">
						<CardExample />
					</div>
				</div>
			</div>
		</main>
	);
};
