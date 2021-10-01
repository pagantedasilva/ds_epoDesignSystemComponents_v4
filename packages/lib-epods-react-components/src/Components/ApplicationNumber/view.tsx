import * as React from 'react';
import { useStyletron } from '../../Themes';
import {
	applicationPhaseStyle,
	applicationLanguageStyle,
	applicationProcedureStyle,
	applicationNumberDossierLines,
	applicationNumberDossierNumber,
	getPhaseDetails,
} from './styles';
import { IDummyProps } from './types';
import { TooltipDoc as Tooltip } from '../Tooltip/storybook/TooltipDoc';

function ViewLocal(props: IDummyProps) {
	const { phase, language = 'EN', contextMenu, number, dossierNumber } = props;
	const ref = React.useRef<HTMLDivElement | null>(null);

	const codePhase = phase && phase.length > 0 ? phase[0].toUpperCase() : 'S';
	const [css, theme]: any = useStyletron();

	const writeToClipboard = (value: string) => {
		if (value) {
			navigator.clipboard.writeText(value);
		}
	};

	const handleOnKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
		if ([' ', 'Enter'].includes(event.key)) {
			writeToClipboard(number);
		}
	};

	const phaseLabel = getPhaseDetails(phase?.toLowerCase(), theme).label;
	const phaseTooltip = `${phaseLabel} phase`;

	return (
		<div
			data-epo="epo-application-number"
			className={css({ display: 'inline-flex', flexDirection: 'column' })}
			onKeyDown={handleOnKeyDown}
		>
			<div className={css({ display: 'flex' })} tabIndex={0} onClick={() => writeToClipboard(number)}>
				<Tooltip content={phaseTooltip} placement="bottom">
					{phase && <div className={css(applicationPhaseStyle(phase, theme))}>{codePhase}</div>}
				</Tooltip>
				<Tooltip
					content="Click to copy the number"
					placement="right"
					mountNode={ref.current ? ref.current : undefined}
				>
					<div className={css({ display: 'flex' })}>
						<div className={css(applicationProcedureStyle(number, theme, phase))}>{number}</div>
					</div>
				</Tooltip>
				<Tooltip content="Procedural language" placement="bottom">
					{language && <div className={css(applicationLanguageStyle(number, theme))}>{language}</div>}
				</Tooltip>
				<span ref={ref}></span>
				{contextMenu}
			</div>
			<Tooltip content="Click to copy the dossier number" placement="bottom">
				{dossierNumber && (
					<div
						className={css({ display: 'flex', position: 'relative' })}
						onClick={() => writeToClipboard(dossierNumber)}
					>
						<div className={css(applicationNumberDossierLines(number, theme))}></div>
						<div className={css(applicationNumberDossierNumber(theme))}>{dossierNumber}</div>
					</div>
				)}
			</Tooltip>
		</div>
	);
}

const View = React.memo(ViewLocal);

export default View;
