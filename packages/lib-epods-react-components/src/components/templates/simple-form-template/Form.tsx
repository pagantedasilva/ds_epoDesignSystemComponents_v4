import React, { useReducer } from 'react';
import { Datepicker, Input, Slider, Checkbox, Button, RadioGroup, Radio, Upload, Textarea, Dropdown, Dialog } from 'index';
import { FormControl } from 'components/form-control';


const initialState = {
	name: '',
	birth: [new Date()],
	gender: '',
	address: '',
	city: '',
	country: '',
	zipCode: '',
	auxZipCode: '',
	phone: '',
	experience: [50],
	recommendation: '1',
	comments: '',
	files: [],
	feedback: {
		all: false,
		ren: false,
		rec: false,
		redu: false,
		aca: false,
		ag: false,
	},
	terms: false,
};

function reducer(state: any, { field, value }: any) {
	return { ...state, [field]: value };
}

export const Form = () => {
	const [state, dispatch] = useReducer(reducer, initialState);
	const onChange = (e: any, type: string | null = null) => {
		if (type == 'birth' || type == 'experience' || type == 'terms') dispatch({ field: type, value: e });
		else if (type == 'feedback_ren') dispatch({ field: 'feedback', value: { ...feedback, ren: !feedback.ren } });
		else if (type == 'feedback_rec') dispatch({ field: 'feedback', value: { ...feedback, rec: !feedback.rec } });
		else if (type == 'feedback_redu') dispatch({ field: 'feedback', value: { ...feedback, redu: !feedback.redu } });
		else if (type == 'feedback_aca') dispatch({ field: 'feedback', value: { ...feedback, aca: !feedback.aca } });
		else if (type == 'feedback_ag') dispatch({ field: 'feedback', value: { ...feedback, ag: !feedback.ag } });
		else if (type == 'feedback')
			if (!feedback.all)
				dispatch({
					field: type,
					value: {
						all: true,
						ren: true,
						rec: true,
						redu: true,
						aca: true,
						ag: true,
					},
				});
			else
				dispatch({
					field: type,
					value: {
						all: false,
						ren: false,
						rec: false,
						redu: false,
						aca: false,
						ag: false,
					},
				});
		else dispatch({ field: e.target.name, value: e.target.value });
	};
	const [isOpenDialog, setIsOpenDialog] = React.useState(false);

	/* const onReset = () => {
		Object.keys(initialState).map((item: any) => {
			dispatch({ field: item, value: initialState[item] });
		});
	}; */
	const {
		name,
		birth,
		gender,
		address,
		city,
		country,
		zipCode,
		auxZipCode,
		phone,
		experience,
		recommendation,
		comments,
		// files,
		feedback,
		terms,
	} = state;
	return (
		<div className="epo-row">
            <div className="col-xs-10">
			<div>
				<h1 className="space-stack-m">My form title</h1>
				<p>(All fields are required unless specified optional)</p>
				<br />
				<h3>Personal information</h3>
				<div className="space-stack-l" style={{
					borderBottom: '1px solid #3a5362',
				}}></div>
			</div>
            <div className="epo-row">
                <div className="col-xs-8">
                    <FormControl label="Full name" required>
                        <Input name="name" value={name} required onChange={onChange}></Input>
                    </FormControl>
                </div>
                <div className="col-xs-8">
                    <FormControl label="Date of birth" required>
                        <Datepicker
                            name="birth"
                            value={birth}
                            required
                            onChange={(date: any) => onChange(date, 'birth')}
                        ></Datepicker>
                    </FormControl>
                </div>
                <div className="space-stack-l col-xs-8">
                    <FormControl label="Gender" required>
                        <Dropdown
                            name="gender"
                            required
                            placeholder="Select an option"
                            items={['Male', 'Female']}
                            style={{ width: '192px' }}
                            onValueChanged={onChange}
                            value={gender}
                        />
                    </FormControl>
                </div>
			</div>
			<div>
				<h3>Contact information</h3>
				<div className="space-stack-l" style={{
					borderBottom: '1px solid #3a5362',
				}}></div>
				
			</div>
            <div className="epo-row">
                <div  className="col-xs-8">
                    <FormControl label="Address" required>
                    <Input name="address" label="Address" required value={address} onChange={onChange}></Input>
                    </FormControl>
                </div>
                <div className="col-xs-8" >
                    <FormControl label="City" required>
                    <Input name="city" label="City" required value={city} onChange={onChange}></Input>
                    </FormControl>
                </div>
                <div className="col-xs-8" >
                    <FormControl label="Country" required>
                    <Dropdown
                        name="country"
                        label="Country"
                        placeholder="Select from the list"
                        items={['Spain', 'France', 'Netherland', 'Brazil']}
                        style={{ width: '192px' }}
                        required
                        onValueChanged={onChange}
                        value={country}
                    /> 
                    </FormControl>
                </div>
                <div  className="col-xs-8">
					<div className="epo-flex">
						<div className="mr-xs epo-col">
							<FormControl label="Zip code" required>
								<Input
									name="zipCode"
									placeholder="Your zip code"
									type="number"
									
									required
									value={zipCode}
									onChange={onChange}
								/>
							</FormControl>
						</div>
						<div className="epo-col">
							<FormControl caption="Zip aux code">
								<Input
									name="auxZipCode"
									placeholder="(Optional)"
									type="number"
									value={auxZipCode}
									onChange={onChange}
								/>
							</FormControl>
						</div>
					</div>
                </div>
                <div className="space-stack-l col-xs-8">
                    <FormControl label="Phone number (optional)">
                    <Input name="phone" type="tel" value={phone} onChange={onChange} />
                    </FormControl>
                </div>
			</div>
			<div >
				<h3>Give us some feedback</h3>
				<div style={{
					borderBottom: '1px solid #3a5362',
				}}></div>
			</div>
            <div className="epo-row">
                <div  className="col-xs-12">
                    <Slider
                        name={experience}
                        min={0}
                        max={100}
                        step={10}
                        value={experience}
                        onChange={({ value }: any) => onChange(value, 'experience')}
                    />
                </div>
                <div  className="col-xs-8">
                    <FormControl label="How did you know from us?">
                    <RadioGroup
                        label="How did you know from us?"
                        name="recommendation"
                        value={recommendation}
                        onChange={onChange}
                    >
                        <Radio value="1">A recommendation from a friend</Radio>
                        <Radio value="2">Found us online</Radio>
                        <Radio value="3">Other</Radio>
                    </RadioGroup>
                    </FormControl>
                </div>
                <div className="space-stack-l col-xs-12">
                    <FormControl label="Comments (optional)" required>
                    <Textarea
                        name="comments"
                        
                        style={{ width: '70%' }}
                        value={comments}
                        onChange={onChange}
                    ></Textarea>
                    </FormControl>
                </div> 
				<div className="col-xs-12">
					<Upload no-auto></Upload>
				</div> 
			</div> 
            <div>
                <div className="space-stack-l" style={{
                    borderBottom: '1px solid #3a5362',
                }}></div>
            </div> 
		<div >
                <FormControl>
				<Checkbox checked={feedback.all} onChange={(_e: any) => onChange(!feedback.all, 'feedback')}>
					Select all options
				</Checkbox>
                </FormControl>
			</div>
			<div className="epo-col   space-stack-m" style={{ marginLeft: '1%' }}>
				<div className="epo-col">
					<Checkbox checked={feedback.ren} onChange={(_e: any) => onChange(!feedback.ren, 'feedback_ren')}>
						Receive email notification from us
					</Checkbox>
				</div>
				<div className="epo-col">
					<Checkbox checked={feedback.rec} onChange={(_e: any) => onChange(!feedback.rec, 'feedback_rec')}>
						Receive SMS confirmations
					</Checkbox>
				</div>
				<div className="epo-col">
					<Checkbox checked={feedback.redu} onChange={(_e: any) => onChange(!feedback.redu, 'feedback_redu')}>
						Receive daily updates
					</Checkbox>
				</div>
				<div className="epo-col">
					<Checkbox checked={feedback.aca} onChange={(_e: any) => onChange(!feedback.aca, 'feedback_aca')}>
						Allow cookies in your account
					</Checkbox>
				</div>
				<div className="epo-col">
					<Checkbox checked={feedback.ag} onChange={(_e: any) => onChange(!feedback.ag, 'feedback_ag')}>
						Allow geolocalisation
					</Checkbox>
				</div>
			</div> 
			<div className="epo-col" style={{ marginTop: '10px' }}>
                <FormControl>
				<Checkbox checked={terms} required name="terms" onChange={(_e: any) => onChange(!terms, 'terms')}>
					I accept all term conditions of use about this application
				</Checkbox>
                </FormControl>
			</div> 

			<hr />
			<div className="epo-col" style={{ marginBottom: '1%' }}>
				{/* <Button theme="secondary" onClick={onReset}>
					Cancel
				</Button> */}
				<Button theme="primary" disabled={!terms} onClick={(_e: any) => setIsOpenDialog(true)}>
					Create account
				</Button>
				<Dialog
					onClose={(_event: any) => {
						setIsOpenDialog(false);
					}}
					isOpen={isOpenDialog}
					header="Profile information"
					onPrimaryButton={(_event: any) => {
                        setIsOpenDialog(false);
					}}
				>
					<div className="epo-grid epo-flex-flow-column">
						<div className="epo-row">
							<div className="epo-flex epo-col">Full Name</div>
							<div className="epo-flex epo-col">{name}</div>
						</div>
						<div className="epo-row">
							<div className="epo-flex epo-col">Date of birth</div>
							<div className="epo-flex epo-col">{JSON.stringify(birth[0])}</div>
						</div>
						<div className="epo-row">
							<div className="epo-flex epo-col">Gender</div>
							<div className="epo-flex epo-col">{gender}</div>
						</div>
						<div className="epo-row">
							<div className="epo-flex epo-col">Address</div>
							<div className="epo-flex epo-col">{address}</div>
						</div>
						<div className="epo-row">
							<div className="epo-flex epo-col">City</div>
							<div className="epo-flex epo-col">{city}</div>
						</div>
						<div className="epo-row">
							<div className="epo-flex epo-col">Country</div>
							<div className="epo-flex epo-col">{country}</div>
						</div>
						<div className="epo-row">
							<div className="epo-flex epo-col">Zip Code</div>
							<div className="epo-flex epo-col">
								{zipCode} {auxZipCode}
							</div>
						</div>
						<div className="epo-row">
							<div className="epo-flex epo-col">Phone number</div>
							<div className="epo-flex epo-col">{phone}</div>
						</div>
						<div className="epo-row">
							<div className="epo-flex epo-col">Experiencie</div>
							<div className="epo-flex epo-col">{experience}</div>
						</div>
						<div className="epo-row">
							<div className="epo-flex epo-col">Recommendation</div>
							<div className="epo-flex epo-col">
								{recommendation == 1 && 'From a friend'}
								{recommendation == 2 && 'Found us online'}
								{recommendation == 3 && 'Other'}
							</div>
						</div>
						<div className="epo-row">
							<div className="epo-flex epo-col">Comments</div>
							<div className="epo-flex epo-col">{comments}</div>
						</div>
						<div className="epo-row">
							<div className="epo-flex epo-col">Feedback</div>
							<div className="epo-flex epo-col">
								{feedback.ren && 'Receive SMS confirmations'}
								{feedback.rec && 'Receive email notification from us'}
								{feedback.redu && 'Receive daily updates'}
								{feedback.aca && 'Allow cookies in your account'}
								{feedback.ag && 'Allow geolocalisation'}
							</div>
						</div>
					</div>
				</Dialog>
			</div>
		</div>
		</div>
	);
};