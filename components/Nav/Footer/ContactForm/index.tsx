import { useForm } from '@formspree/react'
import cx from 'classnames'
import { ChangeEvent, FC, useEffect, useRef, useState } from 'react'
import ReCAPTCHA from 'react-google-recaptcha'
import Button from '~/components/General/Button'

const FORM_ID = process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID!
const SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY!

interface ContactFormProps {
  formFields: {
    label: string
    name: string
    autocomplete?: string
    type: string
    initialValue?: string
    options?: {
      label: string
      value: string
    }[]
    required: boolean
    isTwoColumn?: boolean
  }[]
  className?: string
}

export const ContactForm: FC<ContactFormProps> = ({ formFields, className }) => {
  const defaultValues = formFields.reduce((accumulator, currentField) => {
    accumulator[currentField.name] = ''
    return accumulator
  }, {})
  const [formValues, setFormValues] = useState(structuredClone(defaultValues))
  const [formValuesWithErrors, setFormValuesWithErrors] = useState({})
  const [hasInputBeenFocused, setHasInputBeenFocused] = useState(false)
  const [state, handleSubmit] = useForm(FORM_ID)
  const recaptchaRef = useRef<ReCAPTCHA>()
  const formRef = useRef<HTMLFormElement>()

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormValues({ ...formValues, [name]: value })
    setFormValuesWithErrors({ ...formValuesWithErrors, [name]: false })
  }

  const handleInputFocus = () => {
    if (!hasInputBeenFocused) {
      setHasInputBeenFocused(true)
    }
  }

  const validateForm = async () => {
    const errors = {}
    formFields.forEach(({ name, required }) => {
      if (!formValues[name] && required) {
        errors[name] = true
      }
    })

    if (Object.keys(errors).length) {
      setFormValuesWithErrors(errors)
      return false
    }

    const token = await recaptchaRef.current.executeAsync()
    if (!token) return false

    return true
  }

  useEffect(() => {
    if (state.succeeded) setFormValues(structuredClone(defaultValues))
  }, [state.succeeded])

  return (
    <form
      ref={formRef}
      onSubmit={async (e) => {
        e.preventDefault()
        const isValid = await validateForm()
        if (isValid) await handleSubmit(formValues)
      }}
      className={cx('w-full max-w-[688px]', className, {
        'cursor-not-allowed': state.succeeded,
      })}
    >
      {hasInputBeenFocused && (
        <ReCAPTCHA
          ref={recaptchaRef}
          size="invisible"
          sitekey={SITE_KEY}
        />
      )}
      <div
        className={cx('mb-[72px] grid w-full grid-cols-1 md:grid-cols-2 gap-5 md:w-auto', {
          'pointer-events-none': state.succeeded,
        })}
      >
        {formFields.map(({ label, name, type, required, isTwoColumn }) => (
          <>
            <label
              key={name}
              className={cx('flex flex-col gap-y-2', {
                'col-span-2': isTwoColumn,
              })}
            >
              {type === 'textarea' ? (
                <textarea
                  name={name}
                  placeholder={label}
                  onChange={handleChange}
                  onFocus={handleInputFocus}
                  value={formValues[name]}
                  disabled={state.submitting || state.succeeded}
                  className={cx(
                    'h-[170px] max-h-[250px] min-h-[170px] overflow-y-auto overflow-x-hidden border-b border-b-mid-grey bg-transparent placeholder:text-black',
                    {
                      'col-span-2': isTwoColumn,
                    }
                  )}
                />
              ) : (
                <input
                  name={name}
                  type={type}
                  placeholder={label}
                  onChange={handleChange}
                  onFocus={handleInputFocus}
                  value={formValues[name]}
                  disabled={state.submitting || state.succeeded}
                  required={required}
                  className="h-[36px] border-b border-b-mid-grey bg-transparent placeholder:text-black"
                />
              )}
              {formValuesWithErrors[name] && <span className="text-[13px] text-red">This field is required.</span>}
            </label>
          </>
        ))}
      </div>
      {!state.succeeded ? (
        <div className="flex justify-end">
          <Button
            variant="secondary"
            type="submit"
            disabled={state.submitting || state.succeeded}
            className="w-[108px]"
          >
            Submit
          </Button>
        </div>
      ) : (
        <div className="flex items-center gap-x-2">
          <span className="text-[green]">Thanks for subscribing!</span>
        </div>
      )}
    </form>
  )
}
