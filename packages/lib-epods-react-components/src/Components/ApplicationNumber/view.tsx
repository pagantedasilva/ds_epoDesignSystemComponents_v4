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

const DossierNumber = (props: IDummyProps) => {
	const { number, dossierNumber } = props;

	const [css, theme]: any = useStyletron();

	return (
		<div className={css({ display: 'flex', position: 'relative' })}>
			<div className={css(applicationNumberDossierLines(number, theme))}></div>
			<div className={css(applicationNumberDossierNumber(theme))}>{dossierNumber}</div>
		</div>
	);
};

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

	const phaseLabel = getPhaseDetails(phase?.toLowerCase(), theme).label;
	const phaseTooltip = `${phaseLabel} phase`;

	return (
		<div data-epo="epo-application-number" className="d-flex flex-column">
			<div className="d-flex" tabIndex={0} onClick={() => writeToClipboard(number)}>
				<Tooltip content={phaseTooltip} placement="bottom">
					{phase && (
						<div
							className={`d-flex align-items-center font-weight-normal ${css(
								applicationPhaseStyle(phase, theme),
							)}`}
						>
							{codePhase}
						</div>
					)}
				</Tooltip>
				<Tooltip
					content="Click to copy the number"
					placement="right"
					mountNode={ref.current ? ref.current : undefined}
				>
					<div className="d-flex">
						<div
							className={`d-flex align-items-center font-weight-normal ${css(
								applicationProcedureStyle(number, theme, phase),
							)}`}
						>
							{number}
						</div>
					</div>
				</Tooltip>
				<Tooltip content="Procedural language" placement="bottom">
					{language && (
						<div
							ref={ref}
							className={`d-flex align-items-center font-weight-normal ${css(
								applicationLanguageStyle(number, theme),
							)}`}
						>
							{language}
						</div>
					)}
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
