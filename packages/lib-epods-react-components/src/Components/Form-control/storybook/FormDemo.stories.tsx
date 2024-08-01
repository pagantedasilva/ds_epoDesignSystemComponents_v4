import React from 'react';
import { Button } from '../../Button';
import { FormControl, FormControlFieldset } from '..';
import { Input } from '../../Input';
import { Tooltip } from '../../Tooltip';
import { Dropdown } from '../../Dropdown';
import { Datepicker } from '../../Datepicker';
import { Feedback } from '../../Feedback';
import { Checkbox } from '../../Checkbox';
import { Textarea } from '../../Textarea';
import { IDummyProps } from '../types';

export default {
  title: 'Experimental/FormDemo',
  argTypes: {
    size: {
      table: { category: 'Layout and content' },
      control: { type: 'select', options: ['mini', 'compact', 'default', 'large'] },
      defaultValue: 'default',
    },
  },
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: '',
      },
    },
  },
};

function getAge(birthday: Date) {
  // birthday is a date
  var ageDifMs = Date.now() - birthday.getTime();
  var ageDate = new Date(ageDifMs); // miliseconds from epoch
  return Math.abs(ageDate.getUTCFullYear() - 1970);
}

type Country = { name: string; code: string };
const COUNTRIES: Country[] = [
  { code: 'PT', name: 'Portugal' },
  { code: 'DE', name: 'Germany' },
  { code: 'ES', name: 'Spain' },
];
const COUNTRIES_BY_CODE = COUNTRIES.reduce((acc, cur) => ({ ...acc, [cur.code]: cur }), {});
enum Role {
  ADMIN = 'admin',
  AUDITOR = 'auditor',
}
type FormData = {
  email: string;
  firstname?: string;
  lastname: string;
  country: Country;
  yearsAtEpo: number;
  birthdate: Date;
  roles: Record<Role, boolean>;
  bio?: string;
};
type FormDataError =
  | {
      [key in keyof Required<FormData>]: string | false;
    }
  | null;

type FormDataTouched =
  | {
      [key in keyof Partial<FormData>]: boolean;
    }
  | null;
function isValidEmail(email) {
  const re =
    /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  return re.test(String(email).toLowerCase());
}

export function FormDemo(props: IDummyProps) {
  const [email, setEmail] = React.useState<string>('');
  const emailRef = React.useRef<HTMLInputElement>(null);

  const [firstname, setFirstname] = React.useState('');

  const [lastname, setLastname] = React.useState('');
  const lastnameRef = React.useRef<HTMLInputElement>(null);

  const [country, setCountry] = React.useState<Country | null>(null);
  const countryRef = React.useRef<HTMLSelectElement>(null);

  const [yearsAtEpo, setYearsAtEpo] = React.useState<number | string>('');
  const yearsAtEpoRef = React.useRef<HTMLInputElement>(null);

  const [birthdate, setBirthdate] = React.useState<Date | string>('');
  const birthdateRef = React.useRef<HTMLInputElement>(null);

  const [roles, setRoles] = React.useState<Record<Role, boolean>>({ [Role.ADMIN]: false, [Role.AUDITOR]: false });
  const rolesRef = React.useRef<HTMLInputElement>(null);

  const [bio, setBio] = React.useState('');

  const [showErrors, setShowErrors] = React.useState(false);
  const [errors, setErrors] = React.useState<FormDataError>({
    email: false,
    firstname: false,
    lastname: false,
    country: false,
    yearsAtEpo: false,
    birthdate: false,
    roles: false,
    bio: false,
  });
  const [touched, setTouched] = React.useState<FormDataTouched>({});
  const setFieldTouched = (field: keyof FormData) => setTouched((old) => ({ ...old, [field]: true }));
  function getErrors(
    email: string,
    firstname: string,
    lastname: string,
    country: Country | null,
    yearsAtEpo: number | string,
    birthdate: Date | string,
    roles: Record<Role, boolean>
  ): FormDataError {
    let _errors: FormDataError = {
      email: false,
      firstname: false,
      lastname: false,
      country: false,
      yearsAtEpo: false,
      birthdate: false,
      roles: false,
      bio: false,
    };
    if (!email) {
      _errors.email = 'Email is required';
    } else if (!isValidEmail(email)) {
      _errors.email = 'Email is not valid';
    }

    if (firstname) {
      if (firstname.length < 2) {
        _errors.firstname = 'Firstname needs to have at least 2 characters';
      } else if (firstname.length > 40) {
        _errors.firstname = 'Firstname needs to be shorther than 40 characters';
      }
    }

    if (!lastname) {
      _errors.lastname = 'Lastname is required';
    } else if (lastname.length < 2) {
      _errors.lastname = 'Lastname needs to have at least 2 characters';
    } else if (lastname.length > 40) {
      _errors.lastname = 'Lastname needs to be shorther than 40 characters';
    }

    if (!country) {
      _errors.country = 'Country is required';
    }

    if (yearsAtEpo === undefined || yearsAtEpo === null || yearsAtEpo === '') {
      _errors.yearsAtEpo = 'Years at EPO is required';
    }

    if (!birthdate) {
      _errors.birthdate = 'Birthdate is required';
    } else {
      const age = getAge(birthdate as Date);
      if (age < 18) {
        _errors.birthdate = 'The users needs be 18 years or older';
      }
    }

    if (Object.values(roles).filter(Boolean).length === 0) {
      _errors.roles = 'You need to pick at least one role.';
    }

    return Object.values(_errors).filter(Boolean).length === 0 ? null : _errors;
  }

  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [hasSubmitted, setHasSubmitted] = React.useState(false);
  const feedbackRef = React.useRef();

  function focusOnFirstError() {
    debugger;
    const firstFieldAndRefWithErrors = [
      {
        field: 'email',
        ref: emailRef,
      },
      {
        field: 'lastname',
        ref: lastnameRef,
      },
      {
        field: 'country',
        ref: countryRef,
      },
      {
        field: 'yearsAtEpo',
        ref: yearsAtEpo,
      },
      {
        field: 'birthdate',
        ref: birthdateRef,
      },
      {
        field: 'roles',
        ref: rolesRef,
      },
    ].find((fieldWithRef) => {
      return errors[fieldWithRef.field];
    });
    firstFieldAndRefWithErrors.ref?.current?.focus();
  }

  React.useEffect(() => {
    const _errors = getErrors(email, firstname, lastname, country, yearsAtEpo, birthdate, roles);
    setErrors(_errors);
  }, [email, firstname, lastname, country, yearsAtEpo, birthdate, roles]);

  const submitHandler: React.FormEventHandler = (event) => {
    event.preventDefault();
    setShowErrors(true);
    const _errors = getErrors(email, firstname, lastname, country, yearsAtEpo, birthdate, roles);
    setErrors(_errors);
    if (_errors) {
      focusOnFirstError();
      return;
    }

    setIsSubmitting(true);
    setHasSubmitted(false);
    setTimeout(() => {
      setIsSubmitting(false);
      if (email !== 'joao@epo.org') {
        setErrors({
          email:
            'Email is already taken, please select a different one (note: only joao@epo.org is valid in this demo)',
          firstname: false,
          lastname: false,
          country: false,
          yearsAtEpo: false,
          birthdate: false,
          roles: false,
          bio: false,
        });
        focusOnFirstError();
      } else {
        setHasSubmitted(true);
        (event.target as HTMLFormElement | undefined)?.reset();
        (feedbackRef.current as HTMLFormElement | undefined)?.focus();
      }
    }, 2000);
  };
  return (
    <form
      onSubmit={submitHandler}
      style={{
        width: '300px',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        margin: '10vh auto auto auto',
      }}
    >
      <FormControl size={props.size} label={'Email'} error={(showErrors || touched.email) && errors && errors.email}>
        <Input
          inputRef={emailRef}
          name="email"
          type="email"
          inputMode="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          // aria-required
          required
          placeholder="j.doe@acme.org"
          onBlur={() => {
            setFieldTouched('email');
          }}
        />
      </FormControl>

      <FormControl
        size={props.size}
        label={
          <>
            Firstname <span className="regular">(optional)</span>
          </>
        }
      >
        <Input
          name="firstname"
          value={firstname}
          size={props.size}
          onChange={(e) => {
            setFirstname(e.target.value);
            setFieldTouched('firstname');
          }}
          onBlur={() => {
            setFieldTouched('firstname');
          }}
          placeholder="John"
        />
      </FormControl>
      <FormControl
        size={props.size}
        label={<>Lastname</>}
        error={(showErrors || touched.lastname) && errors && errors.lastname}
      >
        <Input
          inputRef={lastnameRef}
          name="lastname"
          value={lastname}
          size={props.size}
          aria-required
          onChange={(e) => {
            setLastname(e.target.value);
            setFieldTouched('lastname');
          }}
          onBlur={() => {
            setFieldTouched('lastname');
          }}
          placeholder="Doe"
        />
      </FormControl>

      <FormControl
        size={props.size}
        label="Country"
        error={(showErrors || touched.country) && errors && errors.country}
      >
        <Dropdown
          ref={countryRef}
          name="country"
          preset={'select'}
          value={
            country
              ? [
                  {
                    label: country.name,
                    id: country.code,
                  },
                ]
              : []
          }
          options={COUNTRIES.map(({ name, code }) => ({
            label: name,
            id: code,
          }))}
          clearable
          placeholder="Select a country"
          onChange={(params) => {
            const val: string = (params?.option?.id as string) ?? '';
            setCountry(COUNTRIES_BY_CODE[val] ?? null);
            setFieldTouched('country');
          }}
          onBlur={() => {
            setFieldTouched('country');
          }}
        />
      </FormControl>

      <FormControl
        size={props.size}
        label={<>Years at EPO</>}
        error={(showErrors || touched.yearsAtEpo) && errors && errors.yearsAtEpo}
      >
        <Input
          type="number"
          inputMode="numeric"
          inputRef={yearsAtEpoRef}
          name="yearsAtEpo"
          value={yearsAtEpo}
          size={props.size}
          aria-required
          onChange={(e) => {
            console.log('number?', e.target.value);
            setYearsAtEpo(e.target.value);
            setFieldTouched('yearsAtEpo');
          }}
          placeholder="5"
          onBlur={() => {
            setFieldTouched('yearsAtEpo');
          }}
        />
      </FormControl>

      <FormControl
        size={props.size}
        label={<>Birthdate</>}
        error={(showErrors || touched.birthdate) && errors && errors.birthdate}
      >
        <Datepicker
          ref={birthdateRef}
          // inputRef={birthdateRef}
          clearable
          trapTabbing
          value={(birthdate as Date) ?? null}
          onChange={({ date }) => {
            if (!date) {
              setBirthdate('');
            } else if (Array.isArray(date)) {
              setBirthdate('');
            } else {
              setBirthdate(date);
            }
            setFieldTouched('birthdate');
          }}
        />
      </FormControl>
      <FormControlFieldset
        label="Role:"
        error={(showErrors || touched.roles) && errors && errors.roles}
        caption="You need to pick at least one role"
      >
        <>
          <div style={{ width: '100%' }}>
            <Checkbox
              name="role"
              value="admin"
              inputRef={rolesRef}
              checked={!!roles[Role.ADMIN]}
              onChange={(event) => {
                const checked = event.target.checked;
                setRoles((old) => ({
                  ...old,
                  [Role.ADMIN]: checked,
                }));
                setFieldTouched('roles');
              }}
            >
              Admin
            </Checkbox>
          </div>
          <div style={{ width: '100%' }}>
            <Checkbox
              name="role"
              value="auditor"
              className="mt-xs"
              checked={!!roles[Role.AUDITOR]}
              onChange={(event) => {
                const checked = event.target.checked;
                setRoles((old) => ({
                  ...old,
                  [Role.AUDITOR]: checked,
                }));
                setFieldTouched('roles');
              }}
            >
              Auditor
            </Checkbox>
          </div>
        </>
      </FormControlFieldset>

      <FormControl
        size={props.size}
        label={
          <>
            Bio <span className="regular">(optional)</span>
          </>
        }
      >
        <Textarea
          name="bio"
          value={bio}
          onChange={(e) => {
            setFirstname(e.target.value);
            setFieldTouched('bio');
          }}
          onBlur={() => {
            setFieldTouched('bio');
          }}
        />
      </FormControl>

      {/* <div style={{ height: 300 }} /> */}
      <Tooltip
        content={
          errors !== null ? (
            Object.values(errors).filter(Boolean).length === 1 ? (
              <>There is one error in the form. Please fix it first to create a new user.</>
            ) : (
              <>
                There are {Object.values(errors).filter(Boolean).length} errors. Please fix them first to create a new
                user.
              </>
            )
          ) : null
        }
      >
        <span>
          <Button className="w-100" type="submit" aria-disabled={errors !== null} isLoading={isSubmitting}>
            Add User
          </Button>
        </span>
      </Tooltip>
      {hasSubmitted ? <Feedback ref={feedbackRef} text={'User was added.'} kind="positive" /> : null}
    </form>
  );
}
