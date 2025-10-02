import { useFormik } from "formik"
import { Link, useNavigate, useSearchParams } from "react-router-dom"
import SuperButton from "../components/SuperButton"
import Switch from "../components/Switch"
import * as Yup from "yup"
import BasePage from "./layouts/BasePage"
import { toastFormikErrors } from "../utils"
import register from "../api/auth"
import { toast } from "react-toastify"
import PasswordInput from "../components/PasswordInput"

export default function RegisterPage() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const redirectTo = searchParams.get("to")

  const formik = useFormik({
    initialValues: {
      username: "",
      email: "",
      password: "",
      accept: false,
    },
    validationSchema: Yup.object({
      username: Yup.string().required("Username required.").min(4, "Username must be 4 characters or more."),
      email: Yup.string().required("Email required.").email("Invalid email."),
      password: Yup.string().required("Password required.").min(6, "Password must be 6 characters or more."),
      accept: Yup.boolean().required().oneOf([true], "You must accept the terms and conditions."),
    }),
    onSubmit: values => {
      register(values)
        .then(({ data }) => {
          if (data.error === false) {
            formik.resetForm()
            toast.success(data.message, {
              autoClose: 10000,
            })
            if (redirectTo) return navigate(`/login?to=${redirectTo}`)
            else return navigate("/login")
          }
          return toast.error(data.message)
        })
        .catch(error => {
          toast.error(error.response.data.message)
        })
        .finally(() => {
          formik.setSubmitting(false)
        })
    },
  })

  return (
    <BasePage>
      {/* <section className="container">
        <div className="row my-5 py-5">
          <div className="col-md-5 m-auto p-5">
            <h1 className="text-center">Sign Up</h1>
            <span className="text-muted d-block text-center mb-5">Create a new account</span>
            <form onSubmit={formik.handleSubmit}>
              <div className="mb-3">
                <label htmlFor="username" className="form-label">
                  Username:
                </label>
                <input type="text" id="username" className="form-control" {...formik.getFieldProps("username")} />
              </div>
              <div className="mb-3">
                <label htmlFor="email" className="form-label">
                  Email:
                </label>
                <input type="email" id="email" className="form-control" {...formik.getFieldProps("email")} />
              </div>
              <div className="mb-3">
                <label htmlFor="password" className="form-label">
                  Password:
                </label>

                <PasswordInput
                  id="password"
                  className="form-control"
                  placeholder="+6 character or more"
                  skipDemoMode
                  {...formik.getFieldProps("password")}
                />
              </div>
              <div className="d-flex mb-3">
                <Switch
                  onChange={checked => formik.setFieldValue("accept", checked)}
                  name="accept"
                  checked={formik.values.accept}
                  size="small"
                  className="mx-2 mt-1"
                />

                <label htmlFor="accept" className="form-label" onClick={() => formik.setFieldValue("accept", !formik.values.accept)}>
                  I read and accept terms of use & privacy policy of the website.
                </label>
              </div>

              <SuperButton
                type="submit"
                isLoading={formik.isSubmitting}
                disabled={!formik.values.accept || !formik.values.username || !formik.values.email || !formik.values.password || formik.isSubmitting}
                onClick={() => toastFormikErrors(formik.errors)}
                className="btn btn-primary btn-block my-4"
              >
                Sign Up
              </SuperButton>
            </form>
          </div>
        </div>
      </section> */}

      <section className="relative pb-150  pt-10">
        <div className="absolute left-1/2 top-25 -z-10 h-[550px] w-full -translate-x-1/2  bg-[url('/images/hero-gradient.png')] bg-cover bg-center bg-no-repeat opacity-70 md:hidden"></div>
        <div className="mx-auto mb-12 max-w-[475px] text-center">
          <p className="section-tagline">Sign up</p>

          <h2>
            Connect with our <br />
            community
          </h2>
        </div>
        <div className="relative z-10 mx-auto max-w-[510px]">
          <div className="absolute left-1/2 top-1/2 -z-10 flex -translate-x-1/2 -translate-y-1/2 max-md:flex-col">
            <div className="rounded-full bg-primary-200/30  blur-[145px] max-1xl:h-[335px]  max-1xl:w-[335px] 1xl:h-[442px] 1xl:w-[442px]"></div>
            <div className="-ml-[170px] rounded-full  bg-primary-200/50 blur-[145px]  max-1xl:h-[335px] max-1xl:w-[335px] max-md:ml-0 1xl:h-[442px] 1xl:w-[442px]"></div>
            <div className="-ml-[170px] rounded-full  bg-primary-200/30 blur-[145px]  max-1xl:h-[335px] max-1xl:w-[335px] max-md:ml-0 1xl:h-[442px] 1xl:w-[442px]"></div>
          </div>
          <div className="rounded-medium bg-white p-2.5 shadow-nav dark:bg-dark-200">
            <div className="rounded border border-dashed border-gray-100 bg-white p-12 dark:border-borderColor-dark dark:bg-dark-200 max-md:px-5 max-md:py-7">
              <form onSubmit={formik.handleSubmit}>
                <div className="grid grid-cols-12 gap-y-6 ">
                  <div className="col-span-12">
                    <label htmlFor="name" className="mb-2 block font-jakarta_sans text-sm font-medium text-paragraph dark:text-white">
                      Username
                    </label>
                    <input
                      type="text"
                      name="name"
                      id="name"
                      {...formik.getFieldProps("username")}
                      placeholder="Enter Your username"
                      className="block w-full rounded-[48px] border border-borderColor bg-white px-5 py-2.5 text-sm text-paragraph-light outline-none placeholder:text-paragraph-light focus:border-primary dark:border-borderColor-dark dark:bg-dark-200 dark:placeholder:text-paragraph-light dark:focus:border-primary"
                    />
                  </div>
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
                      className="block w-full rounded-[48px] border border-borderColor bg-white px-5 py-2.5 text-sm text-paragraph-light outline-none transition-all duration-300 placeholder:text-paragraph-light focus:border-primary dark:border-borderColor-dark dark:bg-dark-200 dark:placeholder:text-paragraph-light dark:focus:border-primary"
                    />
                  </div>
                  <div className="col-span-full">
                    <label htmlFor="password" className="mb-2 block font-jakarta_sans text-sm font-medium text-paragraph dark:text-white">
                      Password
                    </label>
                    <input
                      type="password"
                      name="password"
                      id="password"
                      {...formik.getFieldProps("password")}
                      placeholder="At least 8 character"
                      className="block w-full rounded-[48px] border border-borderColor bg-white px-5 py-2.5 text-sm text-paragraph-light   outline-none transition-all duration-300 placeholder:text-paragraph-light focus:border-primary dark:border-borderColor-dark dark:bg-dark-200 dark:focus:border-primary"
                    />
                  </div>

                  <div className="col-span-full flex">
                    <Switch
                      onChange={checked => formik.setFieldValue("accept", checked)}
                      name="accept"
                      checked={formik.values.accept}
                      size="small"
                      className="mx-2 mt-1"
                    />

                    <label htmlFor="accept" onClick={() => formik.setFieldValue("accept", !formik.values.accept)}>
                      I read and accept terms of use & privacy policy of the website.
                    </label>
                  </div>

                  <div className="col-span-full ">
                    <button className="btn block w-full" type="submit" onClick={() => toastFormikErrors(formik.errors)}>
                      Sign Up
                    </button>
                  </div>
                </div>
              </form>
              <div className="relative py-8 after:absolute after:top-1/2 after:h-[1px] after:w-full after:-translate-y-1/2 after:border after:border-dashed after:border-borderColor dark:after:border-borderColor-dark">
                <span className=" absolute left-1/2 top-1/2 z-10 inline-block w-10 -translate-x-1/2 -translate-y-1/2 bg-white text-center dark:bg-dark-200">
                  Or
                </span>
              </div>

              <p className="ont-jakarta_sans text-center text-sm font-medium leading-[24px] ">
                Already Have an account?{" "}
                <a
                  href="/login"
                  className="relative inline-block overflow-hidden align-bottom font-jakarta_sans text-sm font-medium leading-[24px] text-paragraph before:absolute before:bottom-0 before:left-0 before:h-[1px] before:w-full before:origin-right before:scale-x-0 before:bg-paragraph  before:transition-transform before:duration-500 before:content-[''] before:hover:origin-left before:hover:scale-x-100 dark:text-white dark:before:bg-white"
                >
                  Login
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </BasePage>
  )
}
