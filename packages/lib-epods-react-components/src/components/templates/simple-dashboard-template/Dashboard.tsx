import React, { useReducer } from 'react';
import { Link as EpoLink, Card as EpoCard } from '../..';

const initialState = null;

function reducer(state: any, value: any) {
	return { ...state, value };
}


const Dashboard: React.FC = () => {


	const [state, dispatch] = useReducer(reducer, initialState);

	const handleSelect = (e: any) => {
		dispatch(e.target.value);
	};


	return (
		<>
			<div>
				<div className="epo-row">
					<div className="col-xs-12 col-xl-4 col-xxl-6  mb-l">
						<EpoCard noMargin fullHeight title="The PATLIB Summit" icon="warning">
							<ul className="m-0 pl-m">
								<li  className="mb-s">
									<EpoLink label="Content link 1" url="#"></EpoLink>
								</li>
								<li  className="mb-s">
									<EpoLink label="Examination Matters 2019 " url="#"></EpoLink>
								</li>
								<li  className="mb-s">
									<EpoLink label="View and manage events" url="#"></EpoLink>
								</li>
								<li  className="mb-s">
									<EpoLink
										label="Boards of Appeal and key decisions 2019"
										url="#"
									></EpoLink>
								</li>
								<li  className="mb-s">
									<EpoLink
										label="EPO Patent Information Conference 2019"
										url="#"
									></EpoLink>
								</li>
								<li>
									<EpoLink label="Content link 6" url="#"></EpoLink>
								</li>
							</ul>
						</EpoCard>
					</div>
					<div className="col-xs-none col-xl-4  col-xxl-6 mb-l">
						<EpoCard noMargin fullHeight title="Notificacions" icon="comment">
							<ul className="m-0 pl-m">
								<li className="mb-s">
									<EpoLink label="Content link 1" url="#"></EpoLink>
								</li>
								<li className="mb-s">
									<EpoLink label="Notification type 1" url="#"></EpoLink>
								</li>
								<li className="mb-s">
									<EpoLink label="show-notifications" url="#"></EpoLink>
								</li>
								<li className="mb-s">
									<EpoLink label="Notification type 4" url="#"></EpoLink>
								</li>
								<li className="mb-s">
									<EpoLink label="Notification type 5" url="#"></EpoLink>
								</li>
								<li>
									<EpoLink label="Content link 6" url="#"></EpoLink>
								</li>
							</ul>
						</EpoCard>
					</div>
					<div className="col-xs-12 col-xl-4  col-xxl-6 mb-l">
						<EpoCard noMargin fullHeight title="Card" icon="languages">
							<ul className="m-0 pl-m">
								<li className="mb-s">
									<EpoLink label="Content link 1  " url="#"></EpoLink>
								</li>
								<li className="mb-s">
									<EpoLink label="User guides" url="#"></EpoLink>
								</li>
								<li className="mb-s">
									<EpoLink label="Common tools" url="#"></EpoLink>
								</li>
								<li className="mb-s">
									<EpoLink label="Service 1" url="#"></EpoLink>
								</li>
								<li className="mb-s">
									<EpoLink label="FAQ" url="#"></EpoLink>
								</li>
								<li className="mb-s">
									<EpoLink label="Content link 6" url="#"></EpoLink>
								</li>
							</ul>
						</EpoCard>
					</div>
					<div className="col-xs-12 col-xl-12  col-xxl-6 mb-l">
						<EpoCard
							noMargin
							fullHeight
							title="Allocation - EPO staff "
							icon="business"
						>
							<h3>Management</h3>
							<div className="epo-content-color space-inset-m">
								<div className="epo-flex space-stack-s">
									<div className="col-xxl-10">Team Manager</div>
									<span className="semi-bold">Maldonado, Sally</span>
								</div>
								<div className="epo-flex space-stack-s">
									<div className="col-xxl-10">Directorate</div>
									<span className="semi-bold">35466</span>
								</div>
								<div className="epo-flex  space-stack-s">
									<div className="col-xxl-10">Director</div>
									<span className="semi-bold">Alvarez de Santamaría, Àlvaro</span>
								</div>
							</div>
						</EpoCard>
					</div>
				</div>
				<div className="epo-row">
					<div className="col-xs-12 col-xl-8 col-xxl-16 col-xs-no-gutter-right col-xl-no-gutter-right col-xxl-no-gutter-right">
						<div className="epo-row">
							<div className="col-xs-none col-xl-5 col-xxl-12  mb-l">
								<EpoCard noMargin fullHeight title="Manage Team" icon="visibility">
									<ul className="m-0 pl-m">
										<li className="mb-s">
											<EpoLink label="Content link 1  " url="#"></EpoLink>
										</li>
										<li className="mb-s">
											<EpoLink label="User guides" url="#"></EpoLink>
										</li>
										<li className="mb-s">
											<EpoLink label="Common tools" url="#"></EpoLink>
										</li>
										<li className="mb-s">
											<EpoLink label="Service 1" url="#"></EpoLink>
										</li>
										<li className="mb-s">
											<EpoLink label="FAQ" url="#"></EpoLink>
										</li>
										<li className="mb-s">
											<EpoLink label="Content link 6" url="#"></EpoLink>
										</li>
									</ul>
								</EpoCard>
							</div>
							<div className="col-xs-12 col-xl-7 col-xxl-12  mb-l">
								<EpoCard noMargin fullHeight title="Key dates" icon="date_range">
									<div className="epo-grid epo-flex-column epo-width">
										<div className="epo-row">
											<div className="epo-col space-inline-m">
												<div className="space-inset-m space-stack-m epo-content-color ">
													<p className="space-stack-s">Date of filing</p>
													<span className="semi-bold">
														21.04.2019
																	</span>
												</div>
											</div>
											<div className="epo-col  space-inline-m">
												<div className="space-inset-m space-stack-m epo-content-color">
													<p className="space-stack-s">Date of filing</p>
													<span className="semi-bold">
														21.04.2019
																	</span>
												</div>
											</div>
											<div className="epo-col">
												<div className="space-inset-m  space-stack-m epo-content-color">
													<p className="space-stack-s">Date of filing</p>
													<span className="semi-bold">
														21.04.2019
																	</span>
												</div>
											</div>
										</div>
										<div className="epo-row  col-xs-none">
											<div className="epo-col  space-inline-m">
												<div className="space-inset-m space-stack-m epo-content-color ">
													<p className="space-stack-s">Date of filing</p>
													<span className="semi-bold">
														21.04.2019
																	</span>
												</div>
											</div>
											<div className="epo-col  space-inline-m">
												<div className="space-inset-m space-stack-m epo-content-color ">
													<p className="space-stack-s">Date of filing</p>
													<span className="semi-bold">
														21.04.2019
																	</span>
												</div>
											</div>
											<div className="epo-col ">
												<div className="space-inset-m  space-stack-m epo-content-color ">
													<p className="space-stack-s"><span>Date of filing</span></p>
													<span className="semi-bold">
														21.04.2019
																	</span>
												</div>
											</div>
										</div>
									</div>
								</EpoCard>
							</div>
						</div>
						<div className="epo-row">
							<div className="col-xs-none col-xl-5 col-xxl-12  mb-l">
								<EpoCard noMargin fullHeight title="General information" icon="info">
									<div className="epo-flex">
										<div className="col-xxl-10">Procedure</div>
										<div className="epo-col space-stack-m">
											<span className="semi-bold">EP</span>
										</div>
									</div>
									<div className="epo-flex">
										<div className="col-xxl-10">Application n.</div>
										<div className="epo-col  space-stack-m">
											<span className="semi-bold">EP 10 756 862</span>
										</div>
									</div>
									<div className="epo-flex">
										<div className="col-xxl-10">Dossier n.</div>
										<div className="epo-col  space-stack-m">
											<span className="semi-bold">EP 10 756 862</span>
										</div>
									</div>
									<div className="epo-flex">
										<div className="col-xxl-10">Publication n.</div>
										<div className="epo-col  space-stack-m">
											<span className="semi-bold">EP 320 7446 (A1)</span>
										</div>
									</div>
									<div className="epo-flex">
										<div className="col-xxl-10">Class</div>
										<div className="epo-col  space-stack-m">
											<span className="semi-bold"> G06F17/24</span>
										</div>
									</div>
								</EpoCard>
							</div>
							<div className="col-xs-12 col-xl-7 col-xxl-12  mb-l">
								<EpoCard
									noMargin
									fullHeight
									title="Division Dir.(1234)"
									icon="people"
								>
									<div className="epo-row space-stack-l  epo-content-color">
										<div className="epo-flex space-inset-m epo-flex-justify-between epo-flex-grow">
											<div className="epo-col">
												<p className="space-stack-s">1st Examiner</p>
												<span className="semi-bold">
													{' '}
																	Eigler, Sara
																</span>
											</div>
											<div className="epo-col">
												<p className="space-stack-s">2nd Examiner</p>
												<span className="semi-bold">
													{' '}
																	Mopolie, Pertra
																</span>
											</div>
											<div className="epo-col">
												<p className="space-stack-s">Chairman</p>
												<span className="semi-bold">
													{' '}
													<strong>Wstern, Alina</strong>
												</span>
											</div>
											<div className="epo-col">
												<p className="space-stack-s">Legal member</p>
												<span className="semi-bold">
													{' '}
													<strong>Smith, Robin</strong>
												</span>
											</div>
										</div>
									</div>
									<div className="epo-row  epo-content-color">
										<div className="epo-flex space-inset-m epo-flex-justify-between epo-flex-grow">
											<div className="epo-col">
												<p className="space-stack-s">1st Examiner</p>
												<span className="semi-bold">
													{' '}
																	Eigler, Sara
																</span>
											</div>
											<div className="epo-col">
												<p className="space-stack-s">2nd Examiner</p>
												<span className="semi-bold">
													{' '}
																	Mopolie, Pertra
																</span>
											</div>
											<div className="epo-col">
												<p className="space-stack-s">Chairman</p>
												<span className="semi-bold">
													{' '}
													<strong>Wstern, Alina</strong>
												</span>
											</div>
											<div className="epo-col">
												<p className="space-stack-s">Legal member</p>
												<span className="semi-bold">
													{' '}
													<strong>Smith, Robin</strong>
												</span>
											</div>
										</div>
									</div>
								</EpoCard>
							</div>
						</div>
					</div>
					<div className="col-xs-12 col-xl-4 col-xxl-8 col-xs-no-gutter-left  col-xl-no-gutter-left  col-xxl-no-gutter-left mb-l">
						<EpoCard
							noMargin
							fullHeight
							title="Procedural / legal changes"
							icon="security"
						>
							<ul className="m-0 pl-m">
								<li className="mb-s">
									<EpoLink label="Alignment with recent case law" url="#"></EpoLink>
								</li>
								<li className="mb-s">
									<EpoLink label="EPC rule changes" url="#"></EpoLink>
								</li>
								<li className="mb-s">
									<EpoLink label="Third-party observations" url="#"></EpoLink>
								</li>
								<li className="mb-s">
									<EpoLink label="New validation states TN and KH" url="#"></EpoLink>
								</li>
								<li className="mb-s">
									<EpoLink label="Migration to IP-based ViCo" url="#"></EpoLink>
								</li>
								<li className="mb-s">
									<EpoLink label="Electronic priority documents" url="#"></EpoLink>
								</li>
								<li className="mb-s">
									<EpoLink label="Alignment with recent case law" url="#"></EpoLink>
								</li>
								<li className="mb-s">
									<EpoLink label="EPC rule changes" url="#"></EpoLink>
								</li>
								<li className="mb-s">
									<EpoLink label="Third-party observations" url="#"></EpoLink>
								</li>
								<li className="mb-s">
									<EpoLink label="New validation states TN and KH" url="#"></EpoLink>
								</li>
								<li className="mb-s">
									<EpoLink label="Migration to IP-based ViCo" url="#"></EpoLink>
								</li>
								<li className="mb-s">
									<EpoLink label="Electronic priority documents" url="#"></EpoLink>
								</li>
							</ul>
						</EpoCard>
					</div>
				</div>
			</div>
		</>
	);
};

export default Dashboard;
