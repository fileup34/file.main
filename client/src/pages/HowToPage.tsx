import React from "react"
import BasePage from "./layouts/BasePage"

export default function HowToPage() {
  return (
    <BasePage>
      <section className="relative pb-150 pt-10 max-md:mb-25">
        <div className="container">
          <h1 className="text-4xl font-bold mb-8 mt-10">How to Use File.energy⚡</h1>

          <p className="mb-4">
            Welcome to File.energy! This guide will walk you through the process of using our platform to efficiently manage and interact with your documents. Follow these steps to get started and make the most of our AI-powered document management system.
          </p>

          <h2 className="text-2xl font-bold mb-4">1. Log In and Upload Documents</h2>
          <p className="mb-4">
            After logging into your File.energy account, navigate to the document upload section. Click the upload button and select the document you wish to process. Our platform supports various file formats, including PDFs, Word documents, and web pages.
          </p>

          <h2 className="text-2xl font-bold mb-4">2. Document Processing</h2>
          <p className="mb-4">
            Once your document is uploaded, our system will begin processing it. You'll see a progress bar or notification indicating the status of the processing. This step allows our AI to analyze and prepare your document for interaction.
          </p>

          <h2 className="text-2xl font-bold mb-4">3. Get a Summary</h2>
          <p className="mb-4">
            After processing is complete, File.energy will provide you with a concise summary of your document's key points. This feature helps you quickly understand the content without having to read through the entire document.
          </p>

          <h2 className="text-2xl font-bold mb-4">4. Ask Questions</h2>
          <p className="mb-4">
            One of the most powerful features of File.energy is the ability to interact with your documents. You can ask questions about the content, and our AI will provide accurate answers based on the information within the document. This feature saves time and enhances your understanding of the material.
          </p>

          <h2 className="text-2xl font-bold mb-4">5. Review Past Interactions</h2>
          <p className="mb-4">
            File.energy saves your document history and chat interactions, allowing you to easily reference past queries and answers. This feature is particularly useful for documents you frequently work with or for tracking the progression of your research and analysis.
          </p>

          <h2 className="text-2xl font-bold mb-4">6. Download or Export Data</h2>
          <p className="mb-4">
            You have the option to download summaries, chat logs, or any other generated output for offline use. This feature ensures that you can access important information even when you're not connected to the platform.
          </p>

          <h2 className="text-2xl font-bold mb-4">Additional Tips</h2>
          <ul className="list-disc pl-6 mb-4">
            <li>Take advantage of our multi-format support to work with a variety of document types.</li>
            <li>Rest assured that your documents are handled securely and with the utmost respect for your privacy.</li>
            <li>We regularly update our platform based on user feedback, so don't hesitate to reach out with suggestions or questions.</li>
          </ul>

          <h2 className="text-2xl font-bold mb-4">Getting Help</h2>
          <p className="mb-4">
            If you encounter any issues or have questions about using File.energy, our support team is here to help. You can reach out to us through the following channels:
          </p>
          
        </div>
      </section>
    </BasePage>
  )
}