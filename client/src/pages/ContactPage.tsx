import { faPaperPlane } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useFormik } from "formik"
import { toast } from "react-toastify"
import * as Yup from "yup"
import { contactUs } from "../api"
import Heading from "../components/Heading"
import SuperButton from "../components/SuperButton"
import { toastFormikErrors } from "../utils"
import BasePage from "./layouts/BasePage"

export default function ContactPage() {
  const formik = useFormik({
    initialValues: {
      subject: "",
      email: "",
      message: "",
    },
    validationSchema: Yup.object({
      subject: Yup.string().required("The Subject is required").min(6, "The subject is too short!"),
      email: Yup.string().email("Invalid email address."),
      message: Yup.string().required("The message is required").min(20, "The message is too short.").max(512, "The message is very long."),
    }),
    onSubmit: values => {
      contactUs(values)
        .then(data => {
          if (!data.errors) {
            toast.success(data.message)
            formik.resetForm()
          } else toast.error(data.message)
        })
        .catch(err => {
          toast.error(err)
        })
        .finally(() => {
          formik.setSubmitting(false)
        })
    },
  })

  return (
    <BasePage>
      {/* <Heading title="Contact Us" subTitle="Feel free reaching us any time."></Heading> */}
      {/* <section className="container">
        <form onSubmit={formik.handleSubmit}>
          <div className="row py-5">
            <div className="col-md-5 m-auto p-5">
              <div className="mb-3">
                <label htmlFor="subject" className="form-label">
                  Subject:
                </label>
                <input type="subject" id="subject" className="form-control" {...formik.getFieldProps("subject")} autoComplete="off" />
              </div>
              <div className="mb-3">
                <label htmlFor="email" className="form-label">
                  Email:
                </label>
                <input type="text" id="email" className="form-control" {...formik.getFieldProps("email")} />
              </div>
              <div className="mb-3">
                <label htmlFor="message" className="form-label">
                  Message:
                </label>
                <textarea id="message" className="form-control" rows={5} {...formik.getFieldProps("message")} />
              </div>
              <SuperButton
                type="submit"
                isLoading={formik.isSubmitting}
                className="btn btn-primary btn-block my-4"
                onClick={() => toastFormikErrors(formik.errors)}
              >
                <FontAwesomeIcon icon={faPaperPlane} /> Send
              </SuperButton>
            </div>
          </div>
        </form>
      </section> */}

      <section id="contact" className="relative pb-150 pt-20">
        <div className="absolute left-1/2  -z-10 h-[550px] w-full -translate-x-1/2  bg-[url('/images/hero-gradient.png')] bg-cover bg-center bg-no-repeat opacity-70 md:hidden"></div>

        <div className="mx-auto mb-12 max-w-[475px] text-center">
          <p className="section-tagline">Contact</p>

          <h2>Feel free reaching us any time.</h2>
        </div>
        <div className="relative z-10 mx-auto max-w-[850px]">
          <div className="absolute left-1/2 top-1/2 -z-10 flex -translate-x-1/2 -translate-y-1/2 max-lg:max-w-full max-md:hidden">
            <div className="h-[442px] w-[442px] rounded-full bg-primary-200/20 blur-[145px]"></div>
            <div className="-ml-[170px] h-[442px] w-[442px] rounded-full bg-primary-200/25 blur-[145px]"></div>
            <div className="-ml-[170px] h-[442px] w-[442px] rounded-full bg-primary-200/20 blur-[145px]"></div>
          </div>
          <div className=" rounded-medium bg-white p-2.5 shadow-nav  dark:bg-dark-200">
            <div className="rounded border border-dashed border-gray-100 bg-white p-12 dark:border-borderColor-dark dark:bg-dark-200 max-md:p-5  ">
              <form onSubmit={formik.handleSubmit}>
                <div className="grid grid-cols-12 max-md:gap-y-10 md:gap-8 md:gap-x-12">
                  <div className="max-md:col-span-full md:col-span-6">
                    <label htmlFor="username" className="mb-2 block font-jakarta_sans text-sm font-medium text-paragraph dark:text-white">
                      Subject
                    </label>
                    <input
                      type="text"
                      name="first-name"
                      id="username"
                      {...formik.getFieldProps("subject")}
                      placeholder="Subject"
                      className="block w-full rounded-[48px] border border-borderColor bg-white px-5 py-2.5 text-sm text-paragraph-light outline-none transition-all duration-300 placeholder:text-paragraph-light focus:border-primary dark:border-borderColor-dark dark:bg-dark-200 dark:placeholder:text-paragraph-light dark:focus:border-primary"
                    />
                  </div>
                  <div className="max-md:col-span-full md:col-span-6">
                    <label htmlFor="email" className="mb-2 block font-jakarta_sans text-sm font-medium text-paragraph dark:text-white">
                      Your Email
                    </label>
                    <input
                      type="email"
                      name="first-name"
                      id="email"
                      {...formik.getFieldProps("email")}
                      placeholder="Email"
                      className="block w-full rounded-[48px] border border-borderColor bg-white px-5 py-2.5 text-sm text-paragraph-light   outline-none transition-all duration-300 placeholder:text-paragraph-light focus:border-primary dark:border-borderColor-dark dark:bg-dark-200 dark:focus:border-primary"
                    />
                  </div>
                  <div className="col-span-full">
                    <label htmlFor="message" className="mb-2 block font-jakarta_sans text-sm font-medium text-paragraph dark:text-white">
                      Message
                    </label>
                    <textarea
                      name="first-name"
                      id="message"
                      {...formik.getFieldProps("message")}
                      rows="10"
                      className="block w-full resize-none rounded border border-borderColor bg-white px-5 py-2.5   text-sm text-paragraph-light outline-none transition-all duration-300 placeholder:text-paragraph-light focus:border-primary dark:border-borderColor-dark dark:bg-dark-200 dark:focus:border-primary"
                    ></textarea>
                  </div>
                  <div className="col-span-full mx-auto text-center">
                    <button type="submit" className="btn" onClick={() => toastFormikErrors(formik.errors)}>
                      Contact Now
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </BasePage>
  )
}
