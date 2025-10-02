import { useFormik } from "formik"
import { useCallback, useEffect, useState } from "react"
import { Link, useNavigate, useSearchParams } from "react-router-dom"
import { toast } from "react-toastify"

import * as Yup from "yup"

import SuperButton from "../components/SuperButton"
import { useAuth } from "../hooks/auth"
import { toastFormikErrors } from "../utils"
import BasePage from "./layouts/BasePage"
import ForgotPasswordModel from "../components/ForgotPasswordModel"
import { useDemo } from "../hooks"

export default function LoginPage() {
  const { isDemo } = useDemo()
  const { Authenticate } = useAuth()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const redirectTo = searchParams.get("to")

  // To show forget password form
  const [show, setShow] = useState(false)

  const formik = useFormik({
    initialValues: {
      email: isDemo ? "admin@test.com" : "",
      password: isDemo ? "123456" : "",
    },
    validationSchema: Yup.object({
      email: Yup.string().email("Invalid email address.").required("Email Required."),
      password: Yup.string().required("Password required."),
    }),
    enableReinitialize: true,
    onSubmit: values => {
      Authenticate(values.email, values.password).then(data => {
        if (!data.errors) {
          toast.success(data.message)
          if (redirectTo) return navigate(redirectTo)
        } else toast.error(data.message)

        formik.setSubmitting(false)
      })
    },
  })

  const onClickSignIn = useCallback(() => {
    toastFormikErrors(formik.errors)
  }, [])

  return (
    <BasePage>
      <section className="relative pb-150  pt-10 max-md:mb-25">
        <div className="absolute left-1/2 top-25 -z-10 h-[550px] w-full -translate-x-1/2  bg-[url('/images/hero-gradient.png')] bg-cover bg-center bg-no-repeat opacity-70 md:hidden"></div>

        <div className="mx-auto mb-12 max-w-[475px] text-center">
          <p className="section-tagline">Login</p>

          <h2>
            Login to your <br />
            account
          </h2>
        </div>
        <div className="relative z-10 mx-auto max-w-[510px]">
          <div className="absolute left-1/2 top-1/2 -z-10 flex -translate-x-1/2 -translate-y-1/2 max-md:hidden max-md:flex-col">
            <div className="rounded-full bg-primary-200/30  blur-[145px] max-1xl:h-[335px]  max-1xl:w-[335px] 1xl:h-[442px] 1xl:w-[442px]"></div>
            <div className="-ml-[170px] rounded-full  bg-primary-200/50 blur-[145px]  max-1xl:h-[335px] max-1xl:w-[335px] max-md:ml-0 1xl:h-[442px] 1xl:w-[442px]"></div>
            <div className="-ml-[170px] rounded-full  bg-primary-200/30 blur-[145px]  max-1xl:h-[335px] max-1xl:w-[335px] max-md:ml-0 1xl:h-[442px] 1xl:w-[442px]"></div>
          </div>
          <div className="rounded-medium bg-white p-2.5 shadow-nav dark:bg-dark-200">
            <div className="rounded border border-dashed border-gray-100 bg-white p-12 dark:border-borderColor-dark dark:bg-dark-200 max-md:px-5 max-md:py-7">
              <form onSubmit={formik.handleSubmit}>
                <div className="grid grid-cols-12 gap-y-6 ">
                  <div className="col-span-12">
                    <label htmlFor="email" className="mb-2 block font-jakarta_sans text-sm font-medium text-paragraph dark:text-white">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      id="email"
                      {...formik.getFieldProps("email")}
                      placeholder="Email address"
                      className="block w-full rounded-[48px] border border-borderColor bg-white px-5 py-3.5 text-sm text-paragraph-light outline-none transition-all duration-300 placeholder:text-paragraph-light focus:border-primary dark:border-borderColor-dark dark:bg-dark-200 dark:placeholder:text-paragraph-light dark:focus:border-primary"
                    />
                  </div>
                  <div className="col-span-full">
                    <label htmlFor="email" className="mb-2 block font-jakarta_sans text-sm font-medium text-paragraph dark:text-white">
                      Password
                    </label>
                    <input
                      type="password"
                      name="password"
                      id="password"
                      {...formik.getFieldProps("password")}
                      placeholder="At least 8 character"
                      className="block w-full rounded-[48px] border border-borderColor bg-white px-5 py-3.5 text-sm text-paragraph-light   outline-none transition-all duration-300 placeholder:text-paragraph-light focus:border-primary dark:border-borderColor-dark dark:bg-dark-200 dark:focus:border-primary"
                    />
                  </div>
                  <div className="col-span-full flex items-center justify-between">
                    <label htmlFor="remember-me" className="flex items-center gap-x-3">
                      <input id="remember-me" type="checkbox" className="peer sr-only" />
                      <div className=" relative h-5 w-5 cursor-pointer rounded-full border border-borderColor after:absolute after:left-1/2 after:top-1/2 after:h-2.5 after:w-2.5 after:-translate-x-1/2 after:-translate-y-1/2 after:rounded-full after:bg-primary after:opacity-0 peer-checked:border-primary peer-checked:after:opacity-100 dark:border-borderColor-dark dark:peer-checked:border-primary"></div>

                      <span className="block font-jakarta_sans text-sm font-medium text-paragraph dark:text-white">Remember me</span>
                    </label>
                    <button
                      type="button"
                      onClick={() => setShow(prev => !prev)}
                      className="relative inline-block overflow-hidden align-bottom font-jakarta_sans text-sm font-medium leading-[24px] text-paragraph before:absolute before:bottom-0 before:left-0 before:h-[1px] before:w-full before:origin-right before:scale-x-0 before:bg-paragraph  before:transition-transform before:duration-500 before:content-[''] before:hover:origin-left before:hover:scale-x-100 dark:text-white dark:before:bg-white"
                    >
                      Forgot Password?
                    </button>
                  </div>
                  <div className="col-span-full ">
                    <button type="submit" className="btn block w-full font-medium" onClick={onClickSignIn}>
                      Login
                    </button>
                  </div>
                  <div className="col-span-full ">
                    <p className="text-center font-jakarta_sans text-sm font-medium leading-[24px]">
                      Not registered yet?{" "}
                      <a
                        href="/register"
                        className="relative inline-block overflow-hidden align-bottom font-jakarta_sans  text-sm font-medium leading-[24px] text-paragraph before:absolute before:bottom-0 before:left-0 before:h-[1px] before:w-full before:origin-right before:scale-x-0 before:bg-paragraph  before:transition-transform before:duration-500 before:content-[''] before:hover:origin-left before:hover:scale-x-100 dark:text-white dark:before:bg-white"
                      >
                        Create an Account
                      </a>
                    </p>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      <ForgotPasswordModel show={show} onHide={() => setShow(prev => !prev)} setShow={setShow} />
    </BasePage>
  )
}
