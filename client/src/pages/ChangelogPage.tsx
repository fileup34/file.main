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

export default function ChangeLogPage() {
  return (
    <BasePage>
      <section className="relative pb-150 pt-10 max-md:mb-25">
        <div className="container">
          <h1 className="text-4xl font-bold mb-8">Changelog</h1>

          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Version 1.0.3</h2>
            <p className="text-lg mb-2">2024-05-29</p>
            <ul className="list-disc pl-6">
              <li>Added chat streaming</li>
              <li>Minor UI fixes.</li>
            </ul>
          </div>

          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Version 1.0.2</h2>
            <p className="text-lg mb-2">2024-05-15</p>
            <ul className="list-disc pl-6">
              <li>API integrations: Seamlessly integrate File.energy with your favorite tools and services using our powerful API.</li>
              <li>Other tweaks and bug fixes.</li>
            </ul>
          </div>

          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Version 1.0.1</h2>
            <p className="text-lg mb-2">2024-05-01</p>
            <ul className="list-disc pl-6">
              <li>Visualization enhancements: Gain deeper insights from your documents with our improved data visualization features.</li>
              <li>Bug fixes and performance improvements.</li>
            </ul>
          </div>

          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Version 1.0.0</h2>
            <p className="text-lg mb-2">2024-04-20</p>
            <ul className="list-disc pl-6">
              <li>Initial release: Chat with your documents like never before!</li>
              <li>Upload and parse PDF, DOCX, and TXT files.</li>
              <li>Ask questions and get accurate answers based on your document content.</li>
            </ul>
          </div>

        </div>
      </section>
    </BasePage>
  )
}