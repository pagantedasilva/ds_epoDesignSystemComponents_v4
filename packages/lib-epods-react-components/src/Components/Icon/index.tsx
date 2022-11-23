import React from 'react';
import { lazy, Suspense } from 'react';
import { sizes, colors } from './styles';
import { IIcon } from './types';
import { useStyletron } from '../../Themes';

export const _MIcon = React.forwardRef((props: Omit<IIcon, 'css'>, ref: any) => {
	const { size = 'small', color = 'inherit', icon, className, ...rest } = props;
	const [css] = useStyletron();

	const isPresetSize = ['x-small', 'small', 'medium', 'large', 'x-large'].includes(size);
	const sizeDefinition = isPresetSize ? sizes[size] : size;

	const isPresetColor = ['validated', 'error', 'warning', 'information'].includes(color);
	const colorDefinition = isPresetColor ? colors[color] : color;

	return (
		<i
			ref={ref}
			aria-hidden="false"
			className={`${className} ${css({
				fontSize: sizeDefinition,
				width: sizeDefinition,
				height: sizeDefinition,
				MinWidth: sizeDefinition,
				MinHeight: sizeDefinition,
				MaxWidth: sizeDefinition,
				MaxHeight: sizeDefinition,
				boxSizing: 'content-box',
				color: colorDefinition,
				display: "inline-block"
			})} epo-icons icon-${icon}`}
			{...rest}
		/>
	);
});

export const MIcon = React.memo(_MIcon);

export const NoIcon = React.forwardRef((props: any, ref: any) => {
	const { size = 'small', color, style, className, ...rest } = props;
	const [css] = useStyletron();

	const isPresetSize = ['x-small', 'small', 'medium', 'large', 'x-large'].includes(size);
	const sizeDefinition = isPresetSize ? sizes[size] : size;

	return (
		<span
			ref={ref}
			aria-hidden="true"
			className={`${className} ${css({
				...{
					width: sizeDefinition,
					height: sizeDefinition,
					MinWidth: sizeDefinition,
					MinHeight: sizeDefinition,
					MaxWidth: sizeDefinition,
					MaxHeight: sizeDefinition,
					boxSizing: 'content-box',
				},
				...style,
			})}`}
			{...rest}
		></span>
	);
});


<<<<<<< HEAD
// export const DIcon = ({ icon, size = '18px', ...rest }: any) => {
=======
/* 

class ErrorBoundary extends React.Component {
	constructor(props) {
	  super(props);
	  this.state = { hasError: false };
	}
  
	static getDerivedStateFromError(error) {
	  return { hasError: true };
	}
  
	componentDidCatch(error, errorInfo) {
	  console.log(error, errorInfo);
	}
  
	render() {
	  if (this.state.hasError) {
		//return <MIcon title="Icon not found" icon="warning" color="red" />;
		return <Warning />
	  }
  
	  return this.props.children; 
	}
  }

  export const DIcon = ({ icon, size = '18px', ...rest }: any) => {
>>>>>>> f0082f9a9ec0791ce4b35014a87da0b57c77d7e3

// 	const isPresetSize = ['x-small', 'small', 'medium', 'large', 'x-large'].includes(size);
// 	const sizeDefinition = isPresetSize ? sizes[size] : size;

// 	const pascalCase = (s: string) => {
// 		const _camelCase = s.replace(/([-_][a-z])/ig, ($1) => {
// 			return $1.toUpperCase()
// 				.replace('-', '')
// 				.replace('_', '');
// 		});
// 		return _camelCase.charAt(0).toUpperCase() + _camelCase.slice(1);
// 	};

<<<<<<< HEAD
// 	let MyComponent;
// 	//	try {
// 	MyComponent = lazy(() => import('@epo/epods-react-components/lib/Icons/' + pascalCase(icon) + '/default'));
// 	/* }
// 	catch (e) {
// 		MyComponent = lazy(() => import('@epo/epods-react-components-testing/lib/Icons/Warning/default'));
// 		console.error("Icon not found: " + icon)
// 	} */

// 	return (
// 		<Suspense fallback={<span style={{ display: 'inline-block', width: sizeDefinition, height: sizeDefinition }}></span>}>
// 			<MyComponent fontSize={size} {...rest} />
// 		</Suspense>
// 	)
// }
=======
	let MyComponent;
	//	try {
	MyComponent = lazy(() => import('@epo/epods-react-components/lib/Icons/' + pascalCase(icon) + '/default'));
	/* }
	catch (e) {
		MyComponent = lazy(() => import('@epo/epods-react-components-testing/lib/Icons/Warning/default'));
		console.error("Icon not found: " + icon)
	} * /

	return (
		
        <ErrorBoundary>
			<Suspense fallback={<span style={{ display: 'inline-block', width: sizeDefinition, height: sizeDefinition }}></span>}>
				<MyComponent fontSize={size} {...rest} />
			</Suspense>
        </ErrorBoundary>
	)
} */
>>>>>>> f0082f9a9ec0791ce4b35014a87da0b57c77d7e3
