import React from 'react';

export default {
	title: 'CssFramework/Layout',
	parameters: {
		docs: {
			page: () => (
				<div className="">
					<style>
						{`
                        .bd-example-border-utils [class^="border"] {
                            display: inline-block;
                            width: 5rem;
                            height: 5rem;
                            margin: .25rem;
                            background-color: #f5f5f5;
                        }
                        `}
					</style>
					<Grid />
				</div>
			),
		},
	},
};

export const Grid = () => {
	return (
		<main role="main" className="p-m">
			<style>
				{`
        .bd-example {
            position: relative;
            padding: 1rem;
            border-style: solid;
            border-color: #f8f9fa;
            border-width: .2rem;
        }
        .highlight {
            line-height: var(--epods--line-height-base-p);
            padding: 1rem;
            margin-bottom: 1rem;
            background-color: #f8f9fa;
            -ms-overflow-style: -ms-autohiding-scrollbar;
        }
        .highlighter-rouge {
                padding: 2px 4px;
                font-size: 90%;
                color: #c7254e;
                background-color: #f9f2f4;
                border-radius: 4px;
                font-size: 14px; 
                font-weight: 700; 
                line-height: 28px;
        }
        .bd-example-row .row>.col, .bd-example-row .row>[class^="col-"] {
            padding-top: .75rem;
            padding-bottom: .75rem;
            background-color: rgba(86,61,124,0.15);
            border: 1px solid rgba(86,61,124,0.2);
        }
        `}
			</style>
			<h1 className="bd-title" id="content">
				Grid system
			</h1>
			<p className="bd-lead">
				Use our powerful mobile-first flexbox grid to build layouts of all shapes and sizes thanks to a twelve
				column system, five default responsive tiers, Sass variables and mixins, and dozens of predefined
				classes.
			</p>

			<h2 id="how-it-works">
				<span className="bd-content-title">How it works</span>
			</h2>
			<hr />
			<p>
				Bootstrap’s grid system uses a series of containers, rows, and columns to layout and align content. It’s
				built with{' '}
				<a href="https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Flexible_Box_Layout/Basic_Concepts_of_Flexbox">
					flexbox
				</a>{' '}
				and is fully responsive. Below is an example and an in-depth look at how the grid comes together.
			</p>
			<p>
				<strong>New to or unfamiliar with flexbox?</strong>{' '}
				<a href="https://css-tricks.com/snippets/css/a-guide-to-flexbox/#flexbox-background">
					Read this CSS Tricks flexbox guide
				</a>{' '}
				for background, terminology, guidelines, and code snippets.
			</p>
			<div className="bd-example bd-example-row">
				<div className="container">
					<div className="row">
						<div className="col">One of three columns</div>
						<div className="col">One of three columns</div>
						<div className="col">One of three columns</div>
					</div>
				</div>
			</div>
			<div className="highlight">
				<pre className="chroma">
					<code className="language-html" data-lang="html">{`
<div className="row">
    <div className="col">One of three columns</div>
    <div className="col">One of three columns</div>
    <div className="col">One of three columns</div>
</div>`}</code>
				</pre>
			</div>
			<p>
				The above example creates three equal-width columns on small, medium, large, and extra large devices
				using our predefined grid classes. Those columns are centered in the page with the parent{' '}
				<code>.container</code>.
			</p>
			<p>Breaking it down, here’s how it works:</p>
			<ul>
				<li>
					Containers provide a means to center and horizontally pad your site’s contents. Use{' '}
					<code>.container</code> for a responsive pixel width or <code>.container-fluid</code> for{' '}
					<code>width: 100%</code> across all viewport and device sizes.
				</li>
				<li>
					Rows are wrappers for columns. Each column has horizontal <code>padding</code> (called a gutter) for
					controlling the space between them. This <code>padding</code> is then counteracted on the rows with
					negative margins. This way, all the content in your columns is visually aligned down the left side.
				</li>
				<li>
					In a grid layout, content must be placed within columns and only columns may be immediate children
					of rows.
				</li>
				<li>
					Thanks to flexbox, grid columns without a specified <code>width</code> will automatically layout as
					equal width columns. For example, four instances of <code>.col-sm</code> will each automatically be
					25% wide from the small breakpoint and up. See the{' '}
					<a href="#auto-layout-columns">auto-layout columns</a> section for more examples.
				</li>
				<li>
					Column classes indicate the number of columns you’d like to use out of the possible 12 per row. So,
					if you want three equal-width columns across, you can use <code>.col-4</code>.
				</li>
				<li>
					Column <code>width</code>s are set in percentages, so they’re always fluid and sized relative to
					their parent element.
				</li>
				<li>
					Columns have horizontal <code>padding</code> to create the gutters between individual columns,
					however, you can remove the <code>margin</code> from rows and <code>padding</code> from columns with{' '}
					<code>.no-gutters</code> on the <code>.row</code>.
				</li>
				<li>
					To make the grid responsive, there are five grid breakpoints, one for each{' '}
					<a href="/docs/4.6/layout/overview/#responsive-breakpoints">responsive breakpoint</a>: all
					breakpoints (extra small), small, medium, large, and extra large.
				</li>
				<li>
					Grid breakpoints are based on minimum width media queries, meaning{' '}
					<strong>they apply to that one breakpoint and all those above it</strong> (e.g.,{' '}
					<code>.col-sm-4</code> applies to small, medium, large, and extra large devices, but not the first{' '}
					<code>xs</code> breakpoint).
				</li>
				<li>
					You can use predefined grid classes (like <code>.col-4</code>) or{' '}
					<a href="#sass-mixins">Sass mixins</a> for more semantic markup.
				</li>
			</ul>
			<p>
				Be aware of the limitations and{' '}
				<a href="https://github.com/philipwalton/flexbugs">bugs around flexbox</a>, like the{' '}
				<a href="https://github.com/philipwalton/flexbugs#flexbug-9">
					inability to use some HTML elements as flex containers
				</a>
				.
			</p>
			<h2 id="grid-options">
				<span className="bd-content-title">Grid options</span>
			</h2>
			<hr />
			<p>
				While Bootstrap uses <code>em</code>s or <code>rem</code>s for defining most sizes, <code>px</code>s are
				used for grid breakpoints and container widths. This is because the viewport width is in pixels and does
				not change with the <a href="https://drafts.csswg.org/mediaqueries-3/#units">font size</a>.
			</p>
			<p>See how aspects of the Bootstrap grid system work across multiple devices with a handy table.</p>
			<table className="table table-bordered table-striped w-100">
				<thead>
					<tr>
						<th></th>
						<th className="text-center">
							Extra small
							<br />
							<small>&lt;576px</small>
						</th>
						<th className="text-center">
							Small
							<br />
							<small>≥576px</small>
						</th>
						<th className="text-center">
							Medium
							<br />
							<small>≥768px</small>
						</th>
						<th className="text-center">
							Large
							<br />
							<small>≥992px</small>
						</th>
						<th className="text-center">
							Extra large
							<br />
							<small>≥1200px</small>
						</th>
					</tr>
				</thead>
				<tbody>
					<tr>
						<th className="text-nowrap" scope="row">
							Max container width
						</th>
						<td>None (auto)</td>
						<td>540px</td>
						<td>720px</td>
						<td>960px</td>
						<td>1140px</td>
					</tr>
					<tr>
						<th className="text-nowrap" scope="row">
							Class prefix
						</th>
						<td>
							<code>.col-</code>
						</td>
						<td>
							<code>.col-sm-</code>
						</td>
						<td>
							<code>.col-md-</code>
						</td>
						<td>
							<code>.col-lg-</code>
						</td>
						<td>
							<code>.col-xl-</code>
						</td>
					</tr>
					<tr>
						<th className="text-nowrap" scope="row">
							# of columns
						</th>
						<td colspan="5">12</td>
					</tr>
					<tr>
						<th className="text-nowrap" scope="row">
							Gutter width
						</th>
						<td colspan="5">30px (15px on each side of a column)</td>
					</tr>
					<tr>
						<th className="text-nowrap" scope="row">
							Nestable
						</th>
						<td colspan="5">Yes</td>
					</tr>
					<tr>
						<th className="text-nowrap" scope="row">
							Column ordering
						</th>
						<td colspan="5">Yes</td>
					</tr>
				</tbody>
			</table>
			<h2 id="auto-layout-columns">
				<span className="bd-content-title">Auto-layout columns</span>
			</h2>
			<hr />
			<p>
				Utilize breakpoint-specific column classes for easy column sizing without an explicit numbered class
				like <code>.col-sm-6</code>.
			</p>
			<h3 id="equal-width">
				<span className="bd-content-title">Equal-width</span>
			</h3>
			<p>
				For example, here are two grid layouts that apply to every device and viewport, from <code>xs</code> to{' '}
				<code>xl</code>. Add any number of unit-less classes for each breakpoint you need and every column will
				be the same width.
			</p>
			<div className="bd-example bd-example-row">
				<div className="container">
					<div className="row">
						<div className="col">1 of 2</div>
						<div className="col">2 of 2</div>
					</div>
					<div className="row">
						<div className="col">1 of 3</div>
						<div className="col">2 of 3</div>
						<div className="col">3 of 3</div>
					</div>
				</div>
			</div>
			<div className="highlight">
				<pre className="chroma">
					<code className="language-html" data-lang="html">
						{`
<div className="container">
    <div className="row">
        <div className="col">1 of 2</div>
        <div className="col">2 of 2</div>
    </div>
    <div className="row">
        <div className="col">1 of 3</div>
        <div className="col">2 of 3</div>
        <div className="col">3 of 3</div>
    </div>
</div>`}{' '}
					</code>
				</pre>
			</div>
			<h3 id="equal-width-multi-line">
				<span className="bd-content-title">Equal-width multi-line</span>
			</h3>
			<p>
				Create equal-width columns that span multiple lines by inserting a <code>.w-100</code> where you want
				the columns to break to a new line. Make the breaks responsive by mixing <code>.w-100</code> with some{' '}
				<a href="/docs/4.6/utilities/display/">responsive display utilities</a>.
			</p>
			<p>
				There was a <a href="https://github.com/philipwalton/flexbugs#flexbug-11">Safari flexbox bug</a> that
				prevented this from working without an explicit <code>flex-basis</code> or <code>border</code>. There
				are workarounds for older browser versions, but they shouldn’t be necessary if your target browsers
				don’t fall into the buggy versions.
			</p>
			<div className="bd-example bd-example-row">
				<div className="container">
					<div className="row">
						<div className="col">col</div>
						<div className="col">col</div>
						<div className="w-100"></div>
						<div className="col">col</div>
						<div className="col">col</div>
					</div>
				</div>
			</div>
			<div className="highlight">
				<pre className="chroma">
					<code className="language-html" data-lang="html">
						{`<div className="container">
    <div className="row">
        <div className="col">col</div>
        <div className="col">col</div>
        <div className="w-100"></div>
        <div className="col">col</div>
        <div className="col">col</div>
    </div>
</div>`}{' '}
					</code>
				</pre>
			</div>
			<h3 id="setting-one-column-width">
				<span className="bd-content-title">Setting one column width</span>
			</h3>
			<p>
				Auto-layout for flexbox grid columns also means you can set the width of one column and have the sibling
				columns automatically resize around it. You may use predefined grid classes (as shown below), grid
				mixins, or inline widths. Note that the other columns will resize no matter the width of the center
				column.
			</p>
			<p>
				Since cols-xs-6 is using 6 of 12 columns from the grid, it means this col is going to use the 50% from
				the full width. This percentage is keeped along bigest viewports.
			</p>
			<div className="bd-example bd-example-row">
				<div className="container">
					<div className="row">
						<div className="col">1 of 3</div>
						<div className="col-xs-6">2 of 3 (wider)</div>
						<div className="col">3 of 3</div>
					</div>
					<div className="row">
						<div className="col">1 of 3</div>
						<div className="col-xs-5">2 of 3 (wider)</div>
						<div className="col">3 of 3</div>
					</div>
				</div>
			</div>
			<div className="highlight">
				<pre className="chroma">
					<code className="language-html" data-lang="html">
						{`
<div className="container">
    <div className="row">
        <div className="col">1 of 3</div>
        <div className="col-xs-6">2 of 3 (wider)</div>
        <div className="col">3 of 3</div>
    </div>
    <div className="row">
        <div className="col">1 of 3</div>
        <div className="col-xs-5">2 of 3 (wider)</div>
        <div className="col">3 of 3</div>
    </div>
</div>`}{' '}
					</code>
				</pre>
			</div>
			<h3 id="variable-width-content">
				<span className="bd-content-title">Variable width content</span>
			</h3>
			<p>
				Use <code>col-auto</code> class to size columns based on the natural width of their content.
			</p>
			<div className="bd-example bd-example-row">
				<div className="container">
					<div className="row justify-content-md-center">
						<div className="col col-lg-2">1 of 3</div>
						<div className="col-auto">Variable width content</div>
						<div className="col col-md-2">3 of 3</div>
					</div>
					<div className="row">
						<div className="col">1 of 3</div>
						<div className="col-auto col-md-6">Variable width content</div>
						<div className="col col-lg-2">3 of 3</div>
					</div>
				</div>
			</div>
			<div className="highlight">
				<pre className="chroma">
					<code className="language-html" data-lang="html">
						{`<div className="container">
	<div className="row justify-content-md-center">
		<div className="col col-lg-2">1 of 3</div>
		<div className="col-auto">Variable width content</div>
		<div className="col col-md-2">3 of 3</div>
	</div>
	<div className="row">
		<div className="col">1 of 3</div>
		<div className="col-auto col-md-6">Variable width content</div>
		<div className="col col-lg-2">3 of 3</div>
	</div>
</div>`}
					</code>
				</pre>
			</div>
			<h2 id="responsive-classes">
				<span className="bd-content-title">Responsive classes</span>
			</h2>
			<hr />
			<p>
				Bootstrap’s grid includes five tiers of predefined classes for building complex responsive layouts.
				Customize the size of your columns on extra small, small, medium, large, or extra large devices however
				you see fit.
			</p>
			<h3 id="all-breakpoints">
				<span className="bd-content-title">All breakpoints</span>
			</h3>
			<p>
				For grids that are the same from the smallest of devices to the largest, use the <code>.col</code> and{' '}
				<code>.col-*</code> classes. Specify a numbered class when you need a particularly sized column;
				otherwise, feel free to stick to <code>.col</code>.
			</p>
			<div className="bd-example bd-example-row">
				<div className="container">
					<div className="row">
						<div className="col">col</div>
						<div className="col">col</div>
						<div className="col">col</div>
						<div className="col">col</div>
					</div>
					<div className="row">
						<div className="col-8">col-8</div>
						<div className="col-4">col-4</div>
					</div>
				</div>
			</div>
			<div className="highlight">
				<pre className="chroma">
					<code className="language-html" data-lang="html">
						{`<div className="container">
	<div className="row">
		<div className="col">col</div>
		<div className="col">col</div>
		<div className="col">col</div>
		<div className="col">col</div>
	</div>
	<div className="row">
		<div className="col-8">col-8</div>
		<div className="col-4">col-4</div>
	</div>
</div>`}
					</code>
				</pre>
			</div>
			<h3 id="stacked-to-horizontal">
				<span className="bd-content-title">Stacked to horizontal</span>
			</h3>
			<p>
				Using a single set of <code>.col-sm-*</code> classes, you can create a basic grid system that starts out
				stacked and becomes horizontal at the small breakpoint (<code>sm</code>).
			</p>
			<div className="bd-example bd-example-row">
				<div className="container">
					<div className="row">
						<div className="col-sm-8">col-sm-8</div>
						<div className="col-sm-4">col-sm-4</div>
					</div>
					<div className="row">
						<div className="col-sm">col-sm</div>
						<div className="col-sm">col-sm</div>
						<div className="col-sm">col-sm</div>
					</div>
				</div>
			</div>
			<div className="highlight">
				<pre className="chroma">
					<code className="language-html" data-lang="html">
						{`<div className="container">
	<div className="row">
		<div className="col-sm-8">col-sm-8</div>
		<div className="col-sm-4">col-sm-4</div>
	</div>
	<div className="row">
		<div className="col-sm">col-sm</div>
		<div className="col-sm">col-sm</div>
		<div className="col-sm">col-sm</div>
	</div>
</div>`}
					</code>
				</pre>
			</div>
			<h3 id="mix-and-match">
				<span className="bd-content-title">Mix and match</span>
			</h3>
			<p>
				Don’t want your columns to simply stack in some grid tiers? Use a combination of different classes for
				each tier as needed. See the example below for a better idea of how it all works.
			</p>
			<div className="bd-example bd-example-row">
				<div className="container">
					<div className="row">
						<div className="col-md-8">.col-md-8</div>
						<div className="col-6 col-md-4">.col-6 .col-md-4</div>
					</div>

					<div className="row">
						<div className="col-6 col-md-4">.col-6 .col-md-4</div>
						<div className="col-6 col-md-4">.col-6 .col-md-4</div>
						<div className="col-6 col-md-4">.col-6 .col-md-4</div>
					</div>

					<div className="row">
						<div className="col-6">.col-6</div>
						<div className="col-6">.col-6</div>
					</div>
				</div>
			</div>
			<div className="highlight">
				<pre className="chroma">
					<code className="language-html" data-lang="html">
						{`<div className="container">
	<div className="row">
		<div className="col-md-8">.col-md-8</div>
		<div className="col-6 col-md-4">.col-6 .col-md-4</div>
	</div>

	<div className="row">
		<div className="col-6 col-md-4">.col-6 .col-md-4</div>
		<div className="col-6 col-md-4">.col-6 .col-md-4</div>
		<div className="col-6 col-md-4">.col-6 .col-md-4</div>
	</div>

	<div className="row">
		<div className="col-6">.col-6</div>
		<div className="col-6">.col-6</div>
	</div>
</div>`}
					</code>
				</pre>
			</div>
			<h3 id="gutters">
				<span className="bd-content-title">Gutters</span>
			</h3>
			<p>
				Gutters can be responsively adjusted by breakpoint-specific padding and negative margin utility classes.
				To change the gutters in a given row, pair a negative margin utility on the <code>.row</code> and
				matching padding utilities on the <code>.col</code>s. The <code>.container</code> or{' '}
				<code>.container-fluid</code> parent may need to be adjusted too to avoid unwanted overflow, using again
				matching padding utility.
			</p>
			<p>
				Here’s an example of customizing the Bootstrap grid at the large (<code>lg</code>) breakpoint and above.
				We’ve increased the <code>.col</code> padding with <code>.px-lg-5</code>, counteracted that with{' '}
				<code>.mx-lg-n5</code> on the parent <code>.row</code> and then adjusted the <code>.container</code>{' '}
				wrapper with <code>.px-lg-5</code>.
			</p>
			<div className="bd-example">
				<div className="container px-lg-5">
					<div className="row mx-lg-n5">
						<div className="col py-3 px-lg-5 border bg-light">Custom column padding</div>
						<div className="col py-3 px-lg-5 border bg-light">Custom column padding</div>
					</div>
				</div>
			</div>
			<div className="highlight">
				<pre className="chroma">
					<code className="language-html" data-lang="html">
						{`<div className="container px-lg-5">
	<div className="row mx-lg-n5">
		<div className="col py-3 px-lg-5 border bg-light">Custom column padding</div>
		<div className="col py-3 px-lg-5 border bg-light">Custom column padding</div>
	</div>
</div>`}
					</code>
				</pre>
			</div>
			<h3 id="row-columns">
				<span className="bd-content-title">Row columns</span>
			</h3>
			<p>
				Use the responsive <code>.row-cols-*</code> classes to quickly set the number of columns that best
				render your content and layout. Whereas normal <code>.col-*</code> classes apply to the individual
				columns (e.g., <code>.col-md-4</code>), the row columns classes are set on the parent <code>.row</code>{' '}
				as a shortcut.
			</p>
			<p>Use these row columns classes to quickly create basic grid layouts or to control your card layouts.</p>
			<div className="bd-example bd-example-row">
				<div className="container">
					<div className="row row-cols-2">
						<div className="col">Column</div>
						<div className="col">Column</div>
						<div className="col">Column</div>
						<div className="col">Column</div>
					</div>
				</div>
			</div>
			<div className="highlight">
				<pre className="chroma">
					<code className="language-html" data-lang="html">
						{`<div className="container">
	<div className="row row-cols-2">
		<div className="col">Column</div>
		<div className="col">Column</div>
		<div className="col">Column</div>
		<div className="col">Column</div>
	</div>
</div>`}
					</code>
				</pre>
			</div>
			<div className="bd-example bd-example-row">
				<div className="container">
					<div className="row row-cols-3">
						<div className="col">Column</div>
						<div className="col">Column</div>
						<div className="col">Column</div>
						<div className="col">Column</div>
					</div>
				</div>
			</div>
			<div className="highlight">
				<pre className="chroma">
					<code className="language-html" data-lang="html">
						{`<div className="container">
	<div className="row row-cols-3">
		<div className="col">Column</div>
		<div className="col">Column</div>
		<div className="col">Column</div>
		<div className="col">Column</div>
	</div>
</div>`}
					</code>
				</pre>
			</div>
			<div className="bd-example bd-example-row">
				<div className="container">
					<div className="row row-cols-4">
						<div className="col">Column</div>
						<div className="col">Column</div>
						<div className="col">Column</div>
						<div className="col">Column</div>
					</div>
				</div>
			</div>
			<div className="highlight">
				<pre className="chroma">
					<code className="language-html" data-lang="html">
						{`<div className="container">
	<div className="row row-cols-4">
		<div className="col">Column</div>
		<div className="col">Column</div>
		<div className="col">Column</div>
		<div className="col">Column</div>
	</div>
</div>`}
					</code>
				</pre>
			</div>
			<div className="bd-example bd-example-row">
				<div className="container">
					<div className="row row-cols-4">
						<div className="col">Column</div>
						<div className="col">Column</div>
						<div className="col-6">Column</div>
						<div className="col">Column</div>
					</div>
				</div>
			</div>
			<div className="highlight">
				<pre className="chroma">
					<code className="language-html" data-lang="html">
						{`<div className="container">
	<div className="row row-cols-4">
		<div className="col">Column</div>
		<div className="col">Column</div>
		<div className="col-6">Column</div>
		<div className="col">Column</div>
	</div>
</div>`}
					</code>
				</pre>
			</div>
			<div className="bd-example bd-example-row">
				<div className="container">
					<div className="row row-cols-1 row-cols-sm-2 row-cols-md-4">
						<div className="col">Column</div>
						<div className="col">Column</div>
						<div className="col">Column</div>
						<div className="col">Column</div>
					</div>
				</div>
			</div>
			<div className="highlight">
				<pre className="chroma">
					<code className="language-html" data-lang="html">
						{`<div className="container">
	<div className="row row-cols-1 row-cols-sm-2 row-cols-md-4">
		<div className="col">Column</div>
		<div className="col">Column</div>
		<div className="col">Column</div>
		<div className="col">Column</div>
	</div>
</div>`}
					</code>
				</pre>
			</div>
			<h2 id="alignment">
				<span className="bd-content-title">Alignment</span>
			</h2>
			<hr />
			<p>
				Use flexbox alignment utilities to vertically and horizontally align columns.{' '}
				<strong>
					Internet Explorer 10-11 do not support vertical alignment of flex items when the flex container has
					a <code>min-height</code> as shown below.
				</strong>{' '}
				<a href="https://github.com/philipwalton/flexbugs#flexbug-3">See Flexbugs #3 for more details.</a>
			</p>
			<h3 id="vertical-alignment">
				<span className="bd-content-title">Vertical alignment</span>
			</h3>
			<div className="bd-example bd-example-row bd-example-row-flex-cols">
				<div className="container">
					<div className="row align-items-start">
						<div className="col">One of three columns</div>
						<div className="col">One of three columns</div>
						<div className="col">One of three columns</div>
					</div>
					<div className="row align-items-center">
						<div className="col">One of three columns</div>
						<div className="col">One of three columns</div>
						<div className="col">One of three columns</div>
					</div>
					<div className="row align-items-end">
						<div className="col">One of three columns</div>
						<div className="col">One of three columns</div>
						<div className="col">One of three columns</div>
					</div>
				</div>
			</div>
			<div className="highlight">
				<pre className="chroma">
					<code className="language-html" data-lang="html">
						{`<div className="container">
	<div className="row align-items-start">
		<div className="col">One of three columns</div>
		<div className="col">One of three columns</div>
		<div className="col">One of three columns</div>
	</div>
	<div className="row align-items-center">
		<div className="col">One of three columns</div>
		<div className="col">One of three columns</div>
		<div className="col">One of three columns</div>
	</div>
	<div className="row align-items-end">
		<div className="col">One of three columns</div>
		<div className="col">One of three columns</div>
		<div className="col">One of three columns</div>
	</div>
</div>`}
					</code>
				</pre>
			</div>
			<div className="bd-example bd-example-row bd-example-row-flex-cols">
				<div className="container">
					<div className="row">
						<div className="col align-self-start">One of three columns</div>
						<div className="col align-self-center">One of three columns</div>
						<div className="col align-self-end">One of three columns</div>
					</div>
				</div>
			</div>
			<div className="highlight">
				<pre className="chroma">
					<code className="language-html" data-lang="html">
						{`<div className="container">
	<div className="row">
		<div className="col align-self-start">One of three columns</div>
		<div className="col align-self-center">One of three columns</div>
		<div className="col align-self-end">One of three columns</div>
	</div>
</div>`}
					</code>
				</pre>
			</div>
			<h3 id="horizontal-alignment">
				<span className="bd-content-title">Horizontal alignment</span>
			</h3>
			<div className="bd-example bd-example-row">
				<div className="container">
					<div className="row justify-content-start">
						<div className="col-4">One of two columns</div>
						<div className="col-4">One of two columns</div>
					</div>
					<div className="row justify-content-center">
						<div className="col-4">One of two columns</div>
						<div className="col-4">One of two columns</div>
					</div>
					<div className="row justify-content-end">
						<div className="col-4">One of two columns</div>
						<div className="col-4">One of two columns</div>
					</div>
					<div className="row justify-content-around">
						<div className="col-4">One of two columns</div>
						<div className="col-4">One of two columns</div>
					</div>
					<div className="row justify-content-between">
						<div className="col-4">One of two columns</div>
						<div className="col-4">One of two columns</div>
					</div>
				</div>
			</div>
			<div className="highlight">
				<pre className="chroma">
					<code className="language-html" data-lang="html">
						{`<div className="container">
	<div className="row justify-content-start">
		<div className="col-4">One of two columns</div>
		<div className="col-4">One of two columns</div>
	</div>
	<div className="row justify-content-center">
		<div className="col-4">One of two columns</div>
		<div className="col-4">One of two columns</div>
	</div>
	<div className="row justify-content-end">
		<div className="col-4">One of two columns</div>
		<div className="col-4">One of two columns</div>
	</div>
	<div className="row justify-content-around">
		<div className="col-4">One of two columns</div>
		<div className="col-4">One of two columns</div>
	</div>
	<div className="row justify-content-between">
		<div className="col-4">One of two columns</div>
		<div className="col-4">One of two columns</div>
	</div>
</div>`}
					</code>
				</pre>
			</div>
			<h3 id="no-gutters">
				<span className="bd-content-title">No gutters</span>
			</h3>
			<p>
				The gutters between columns in our predefined grid classes can be removed with <code>.no-gutters</code>.
				This removes the negative <code>margin</code>s from <code>.row</code> and the horizontal{' '}
				<code>padding</code> from all immediate children columns.
			</p>
			<p>
				Here’s the source code for creating these styles. Note that column overrides are scoped to only the
				first children columns and are targeted via{' '}
				<a href="https://developer.mozilla.org/en-US/docs/Web/CSS/Attribute_selectors">attribute selector</a>.
				While this generates a more specific selector, column padding can still be further customized with{' '}
				<a href="/docs/4.6/utilities/spacing/">spacing utilities</a>.
			</p>
			<p>
				<strong>Need an edge-to-edge design?</strong> Drop the parent <code>.container</code> or{' '}
				<code>.container-fluid</code>.
			</p>
			<div className="highlight">
				<pre className="chroma">
					<code className="language-scss" data-lang="scss"></code>
				</pre>
			</div>
			<p>
				In practice, here’s how it looks. Note you can continue to use this with all other predefined grid
				classes (including column widths, responsive tiers, reorders, and more).
			</p>
			<div className="bd-example bd-example-row">
				<div className="row no-gutters">
					<div className="col-sm-6 col-md-8">.col-sm-6 .col-md-8</div>
					<div className="col-6 col-md-4">.col-6 .col-md-4</div>
				</div>
			</div>
			<div className="highlight">
				<pre className="chroma">
					<code className="language-html" data-lang="html">
						{`<div className="row no-gutters">
	<div className="col-sm-6 col-md-8">.col-sm-6 .col-md-8</div>
	<div className="col-6 col-md-4">.col-6 .col-md-4</div>
</div>`}
					</code>
				</pre>
			</div>
			<h3 id="column-wrapping">
				<span className="bd-content-title">Column wrapping</span>
			</h3>
			<p>
				If more than 12 columns are placed within a single row, each group of extra columns will, as one unit,
				wrap onto a new line.
			</p>
			<div className="bd-example bd-example-row">
				<div className="container">
					<div className="row">
						<div className="col-9">.col-9</div>
						<div className="col-4">
							.col-4
							<br />
							Since 9 + 4 = 13 &gt; 12, this 4-column-wide div gets wrapped onto a new line as one
							contiguous unit.
						</div>
						<div className="col-6">
							.col-6
							<br />
							Subsequent columns continue along the new line.
						</div>
					</div>
				</div>
			</div>
			<div className="highlight">
				<pre className="chroma">
					<code className="language-html" data-lang="html">
						{`<div className="container">
	<div className="row">
		<div className="col-9">.col-9</div>
		<div className="col-4">
			.col-4
			<br />
			Since 9 + 4 = 13 &gt; 12, this 4-column-wide div gets wrapped onto a new line as one
			contiguous unit.
		</div>
		<div className="col-6">
			.col-6
			<br />
			Subsequent columns continue along the new line.
		</div>
	</div>
</div>`}
					</code>
				</pre>
			</div>
			<h3 id="column-breaks">
				<span className="bd-content-title">Column breaks</span>
			</h3>
			<p>
				Breaking columns to a new line in flexbox requires a small hack: add an element with{' '}
				<code>width: 100%</code> wherever you want to wrap your columns to a new line. Normally this is
				accomplished with multiple <code>.row</code>s, but not every implementation method can account for this.
			</p>
			<div className="bd-example bd-example-row">
				<div className="container">
					<div className="row">
						<div className="col-6 col-sm-3">.col-6 .col-sm-3</div>
						<div className="col-6 col-sm-3">.col-6 .col-sm-3</div>

						<div className="w-100"></div>

						<div className="col-6 col-sm-3">.col-6 .col-sm-3</div>
						<div className="col-6 col-sm-3">.col-6 .col-sm-3</div>
					</div>
				</div>
			</div>
			<div className="highlight">
				<pre className="chroma">
					<code className="language-html" data-lang="html">
						{`<div className="container">
	<div className="row">
		<div className="col-6 col-sm-3">.col-6 .col-sm-3</div>
		<div className="col-6 col-sm-3">.col-6 .col-sm-3</div>

		<div className="w-100"></div>

		<div className="col-6 col-sm-3">.col-6 .col-sm-3</div>
		<div className="col-6 col-sm-3">.col-6 .col-sm-3</div>
	</div>
</div>`}
					</code>
				</pre>
			</div>
			<p>
				You may also apply this break at specific breakpoints with our{' '}
				<a href="/docs/4.6/utilities/display/">responsive display utilities</a>.
			</p>
			<div className="bd-example bd-example-row">
				<div className="container">
					<div className="row">
						<div className="col-6 col-sm-4">.col-6 .col-sm-4</div>
						<div className="col-6 col-sm-4">.col-6 .col-sm-4</div>

						<div className="w-100 d-none d-md-block"></div>

						<div className="col-6 col-sm-4">.col-6 .col-sm-4</div>
						<div className="col-6 col-sm-4">.col-6 .col-sm-4</div>
					</div>
				</div>
			</div>
			<div className="highlight">
				<pre className="chroma">
					<code className="language-html" data-lang="html">
						{`<div className="container">
	<div className="row">
		<div className="col-6 col-sm-4">.col-6 .col-sm-4</div>
		<div className="col-6 col-sm-4">.col-6 .col-sm-4</div>

		<div className="w-100 d-none d-md-block"></div>

		<div className="col-6 col-sm-4">.col-6 .col-sm-4</div>
		<div className="col-6 col-sm-4">.col-6 .col-sm-4</div>
	</div>
</div>`}
					</code>
				</pre>
			</div>
			<h2 id="reordering">
				<span className="bd-content-title">Reordering</span>
			</h2>
			<hr />
			<h3 id="order-classes">
				<span className="bd-content-title">Order classes</span>
			</h3>
			<p>
				Use <code>.order-</code> classes for controlling the <strong>visual order</strong> of your content.
				These classes are responsive, so you can set the <code>order</code> by breakpoint (e.g.,{' '}
				<code>.order-1.order-md-2</code>). Includes support for <code>1</code> through <code>12</code> across
				all five grid tiers.
			</p>
			<div className="bd-example bd-example-row">
				<div className="container">
					<div className="row">
						<div className="col">First in DOM, no order applied</div>
						<div className="col order-12">Second in DOM, with a larger order</div>
						<div className="col order-1">Third in DOM, with an order of 1</div>
					</div>
				</div>
			</div>
			<div className="highlight">
				<pre className="chroma">
					<code className="language-html" data-lang="html">
						{`<div className="container">
	<div className="row">
		<div className="col">First in DOM, no order applied</div>
		<div className="col order-12">Second in DOM, with a larger order</div>
		<div className="col order-1">Third in DOM, with an order of 1</div>
	</div>
</div>`}
					</code>
				</pre>
			</div>
			<p>
				There are also responsive <code>.order-first</code> and <code>.order-last</code> classes that change the{' '}
				<code>order</code> of an element by applying <code>order: -1</code> and <code>order: 13</code> (
				<code>order: $columns + 1</code>), respectively. These classes can also be intermixed with the numbered{' '}
				<code>.order-*</code> classes as needed.
			</p>
			<div className="bd-example bd-example-row">
				<div className="container">
					<div className="row">
						<div className="col order-last">First in DOM, ordered last</div>
						<div className="col">Second in DOM, unordered</div>
						<div className="col order-first">Third in DOM, ordered first</div>
					</div>
				</div>
			</div>
			<div className="highlight">
				<pre className="chroma">
					<code className="language-html" data-lang="html">
						{`<div className="container">
	<div className="row">
		<div className="col order-last">First in DOM, ordered last</div>
		<div className="col">Second in DOM, unordered</div>
		<div className="col order-first">Third in DOM, ordered first</div>
	</div>
</div>`}
					</code>
				</pre>
			</div>
			<h3 id="offsetting-columns">
				<span className="bd-content-title">Offsetting columns</span>
			</h3>
			<p>
				You can offset grid columns in two ways: our responsive <code>.offset-</code> grid classes and our{' '}
				<a href="/docs/4.6/utilities/spacing/">margin utilities</a>. Grid classes are sized to match columns
				while margins are more useful for quick layouts where the width of the offset is variable.
			</p>
			<h4 id="offset-classes">
				<span className="bd-content-title">Offset classes</span>
			</h4>
			<p>
				Move columns to the right using <code>.offset-md-*</code> classes. These classes increase the left
				margin of a column by <code>*</code> columns. For example, <code>.offset-md-4</code> moves{' '}
				<code>.col-md-4</code> over four columns.
			</p>
			<div className="bd-example bd-example-row">
				<div className="container">
					<div className="row">
						<div className="col-md-4">.col-md-4</div>
						<div className="col-md-4 offset-md-4">.col-md-4 .offset-md-4</div>
					</div>
					<div className="row">
						<div className="col-md-3 offset-md-3">.col-md-3 .offset-md-3</div>
						<div className="col-md-3 offset-md-3">.col-md-3 .offset-md-3</div>
					</div>
					<div className="row">
						<div className="col-md-6 offset-md-3">.col-md-6 .offset-md-3</div>
					</div>
				</div>
			</div>
			<div className="highlight">
				<pre className="chroma">
					<code className="language-html" data-lang="html">
						{`<div className="container">
	<div className="row">
		<div className="col-md-4">.col-md-4</div>
		<div className="col-md-4 offset-md-4">.col-md-4 .offset-md-4</div>
	</div>
	<div className="row">
		<div className="col-md-3 offset-md-3">.col-md-3 .offset-md-3</div>
		<div className="col-md-3 offset-md-3">.col-md-3 .offset-md-3</div>
	</div>
	<div className="row">
		<div className="col-md-6 offset-md-3">.col-md-6 .offset-md-3</div>
	</div>
</div>`}
					</code>
				</pre>
			</div>
			<p>
				In addition to column clearing at responsive breakpoints, you may need to reset offsets. See this in
				action in <a href="/docs/4.6/examples/grid/">the grid example</a>.
			</p>
			<div className="bd-example bd-example-row">
				<div className="container">
					<div className="row">
						<div className="col-sm-5 col-md-6">.col-sm-5 .col-md-6</div>
						<div className="col-sm-5 offset-sm-2 col-md-6 offset-md-0">
							.col-sm-5 .offset-sm-2 .col-md-6 .offset-md-0
						</div>
					</div>
					<div className="row">
						<div className="col-sm-6 col-md-5 col-lg-6">.col-sm-6 .col-md-5 .col-lg-6</div>
						<div className="col-sm-6 col-md-5 offset-md-2 col-lg-6 offset-lg-0">
							.col-sm-6 .col-md-5 .offset-md-2 .col-lg-6 .offset-lg-0
						</div>
					</div>
				</div>
			</div>
			<div className="highlight">
				<pre className="chroma">
					<code className="language-html" data-lang="html">
						{`<div className="container">
	<div className="row">
		<div className="col-sm-5 col-md-6">.col-sm-5 .col-md-6</div>
		<div className="col-sm-5 offset-sm-2 col-md-6 offset-md-0">
			.col-sm-5 .offset-sm-2 .col-md-6 .offset-md-0
		</div>
	</div>
	<div className="row">
		<div className="col-sm-6 col-md-5 col-lg-6">.col-sm-6 .col-md-5 .col-lg-6</div>
		<div className="col-sm-6 col-md-5 offset-md-2 col-lg-6 offset-lg-0">
			.col-sm-6 .col-md-5 .offset-md-2 .col-lg-6 .offset-lg-0
		</div>
	</div>
</div>`}
					</code>
				</pre>
			</div>
			<h4 id="margin-utilities">
				<span className="bd-content-title">Margin utilities</span>
			</h4>
			<p>
				With the move to flexbox in v4, you can use margin utilities like <code>.mr-auto</code> to force sibling
				columns away from one another.
			</p>
			<div className="bd-example bd-example-row">
				<div className="container">
					<div className="row">
						<div className="col-md-4">.col-md-4</div>
						<div className="col-md-4 ml-auto">.col-md-4 .ml-auto</div>
					</div>
					<div className="row">
						<div className="col-md-3 ml-md-auto">.col-md-3 .ml-md-auto</div>
						<div className="col-md-3 ml-md-auto">.col-md-3 .ml-md-auto</div>
					</div>
					<div className="row">
						<div className="col-auto mr-auto">.col-auto .mr-auto</div>
						<div className="col-auto">.col-auto</div>
					</div>
				</div>
			</div>
			<div className="highlight">
				<pre className="chroma">
					<code className="language-html" data-lang="html">
						{`<div className="container">
	<div className="row">
		<div className="col-md-4">.col-md-4</div>
		<div className="col-md-4 ml-auto">.col-md-4 .ml-auto</div>
	</div>
	<div className="row">
		<div className="col-md-3 ml-md-auto">.col-md-3 .ml-md-auto</div>
		<div className="col-md-3 ml-md-auto">.col-md-3 .ml-md-auto</div>
	</div>
	<div className="row">
		<div className="col-auto mr-auto">.col-auto .mr-auto</div>
		<div className="col-auto">.col-auto</div>
	</div>
</div>`}
					</code>
				</pre>
			</div>
			<h2 id="nesting">
				<span className="bd-content-title">Nesting</span>
			</h2>
			<p>
				To nest your content with the default grid, add a new <code>.row</code> and set of{' '}
				<code>.col-sm-*</code> columns within an existing <code>.col-sm-*</code> column. Nested rows should
				include a set of columns that add up to 12 or fewer (it is not required that you use all 12 available
				columns).
			</p>
			<div className="bd-example bd-example-row">
				<div className="container">
					<div className="row">
						<div className="col-sm-9">
							Level 1: .col-sm-9
							<div className="row">
								<div className="col-8 col-sm-6">Level 2: .col-8 .col-sm-6</div>
								<div className="col-4 col-sm-6">Level 2: .col-4 .col-sm-6</div>
							</div>
						</div>
					</div>
				</div>
			</div>
			<div className="highlight">
				<pre className="chroma">
					<code className="language-html" data-lang="html">
						{`<div className="container">
	<div className="row">
		<div className="col-sm-9">
			Level 1: .col-sm-9
			<div className="row">
				<div className="col-8 col-sm-6">Level 2: .col-8 .col-sm-6</div>
				<div className="col-4 col-sm-6">Level 2: .col-4 .col-sm-6</div>
			</div>
		</div>
	</div>
</div>`}
					</code>
				</pre>
			</div>
			<h2 id="sass-mixins">
				<span className="bd-content-title">Sass mixins</span>
			</h2>
			<hr />
			<p>
				When using Bootstrap’s source Sass files, you have the option of using Sass variables and mixins to
				create custom, semantic, and responsive page layouts. Our predefined grid classes use these same
				variables and mixins to provide a whole suite of ready-to-use classes for fast responsive layouts.
			</p>
			<h3 id="variables">
				<span className="bd-content-title">Variables</span>
			</h3>
			<p>
				Variables and maps determine the number of columns, the gutter width, and the media query point at which
				to begin floating columns. We use these to generate the predefined grid classes documented above, as
				well as for the custom mixins listed below.
			</p>
			<div className="highlight">
				<pre className="chroma">
					<code className="language-scss" data-lang="scss"></code>
				</pre>
			</div>
			<h3 id="mixins">
				<span className="bd-content-title">Mixins</span>
			</h3>
			<p>
				Mixins are used in conjunction with the grid variables to generate semantic CSS for individual grid
				columns.
			</p>
			<div className="highlight">
				<pre className="chroma">
					<code className="language-scss" data-lang="scss"></code>
				</pre>
			</div>
			<h3 id="example-usage">
				<span className="bd-content-title">Example usage</span>
			</h3>
			<p>
				You can modify the variables to your own custom values, or just use the mixins with their default
				values. Here’s an example of using the default settings to create a two-column layout with a gap
				between.
			</p>
			<div className="highlight">
				<pre className="chroma">
					<code className="language-scss" data-lang="scss"></code>
				</pre>
			</div>
			<div className="bd-example">
				<div className="example-container">
					<div className="example-row">
						<div className="example-content-main">Main content</div>
						<div className="example-content-secondary">Secondary content</div>
					</div>
				</div>
			</div>
			<div className="highlight">
				<pre className="chroma">
					<code className="language-html" data-lang="html">
						{`<div className="example-row">
	<div className="example-content-main">Main content</div>
	<div className="example-content-secondary">Secondary content</div>
</div>`}
					</code>
				</pre>
			</div>
			<h2 id="customizing-the-grid">
				<span className="bd-content-title">Customizing the grid</span>
			</h2>
			<hr />
			<p>
				Using our built-in grid Sass variables and maps, it’s possible to completely customize the predefined
				grid classes. Change the number of tiers, the media query dimensions, and the container widths—then
				recompile.
			</p>
			<h3 id="columns-and-gutters">
				<span className="bd-content-title">Columns and gutters</span>
			</h3>
			<p>
				The number of grid columns can be modified via Sass variables. <code>$grid-columns</code> is used to
				generate the widths (in percent) of each individual column while <code>$grid-gutter-width</code> sets
				the width for the column gutters.
			</p>
			<div className="highlight">
				<pre className="chroma">
					<code className="language-scss" data-lang="scss"></code>
				</pre>
			</div>
			<h3 id="grid-tiers">
				<span className="bd-content-title">Grid tiers</span>
			</h3>
			<p>
				Moving beyond the columns themselves, you may also customize the number of grid tiers. If you wanted
				just four grid tiers, you’d update the <code>$grid-breakpoints</code> and{' '}
				<code>$container-max-widths</code> to something like this:
			</p>
			<div className="highlight">
				<pre className="chroma">
					<code className="language-scss" data-lang="scss"></code>
				</pre>
			</div>
			<p>
				When making any changes to the Sass variables or maps, you’ll need to save your changes and recompile.
				Doing so will output a brand new set of predefined grid classes for column widths, offsets, and
				ordering. Responsive visibility utilities will also be updated to use the custom breakpoints. Make sure
				to set grid values in <code>px</code> (not <code>rem</code>, <code>em</code>, or <code>%</code>).
			</p>
		</main>
	);
};
