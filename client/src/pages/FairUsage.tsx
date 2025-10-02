import React from 'react';
import BasePage from "./layouts/BasePage";

export default function FairUsagePolicyPage() {
  return (
    <BasePage>
      <section className="relative pb-150 pt-10 max-md:mb-25">
        <div className="container">
          <h1 className="text-4xl font-bold mb-8">Fair Usage Policy</h1>

          <p className="mb-4">
            Welcome to File Energy's Fair Usage Policy. This policy is designed to ensure that all our users can enjoy our services fairly and efficiently. By using our services, you agree to comply with this Fair Usage Policy.
          </p>

          <h2 className="text-2xl font-bold mb-4">1. Purpose</h2>
          <p className="mb-4">
            The purpose of this Fair Usage Policy is to ensure that all users have equitable access to our services and to prevent abuse of our systems. We aim to provide a high-quality service to all our users while maintaining the integrity and performance of our platform.
          </p>

          <h2 className="text-2xl font-bold mb-4">2. Scope</h2>
          <p className="mb-4">
            This policy applies to all users of File Energy's services, including but not limited to our document processing, AI-powered chat, and data visualization features.
          </p>

          <h2 className="text-2xl font-bold mb-4">3. Fair Usage Guidelines</h2>
          <ol className="list-decimal pl-6 mb-4" style={{ listStyleType: 'disc', paddingLeft: '20px' }}>
            <li className="mb-2">
              <strong>Reasonable Use:</strong> Users are expected to use our services in a reasonable manner. Excessive or unreasonable use that negatively impacts other users or our systems may result in restrictions.
            </li>
            <li className="mb-2">
              <strong>Document Processing Limits:</strong> We may implement limits on the number or size of documents that can be processed within a given time period to ensure fair access for all users.
            </li>
            <li className="mb-2">
              <strong>API Usage:</strong> If you're using our API, please adhere to the rate limits specified in our API documentation. Excessive API calls may be throttled or blocked.
            </li>
            <li className="mb-2">
              <strong>Multiple Accounts:</strong> Creating multiple accounts to circumvent usage limits is not permitted.
            </li>
          </ol>

          <h2 className="text-2xl font-bold mb-4">4. Prohibited Activities</h2>
          <p className="mb-4">The following activities are strictly prohibited:</p>
          <ul className="list-disc pl-6 mb-4"  style={{ listStyleType: 'disc', paddingLeft: '20px' }}>
            <li>Uploading or processing any illegal content</li>
            <li>Using our services for academic dishonesty or plagiarism</li>
            <li>Attempting to reverse-engineer our systems</li>
            <li>Uploading content that infringes on copyrights or intellectual property rights</li>
            <li>Using our services to generate harmful or malicious content</li>
            <li>Automated scraping or bulk processing without prior written consent</li>
          </ul>

          <h2 className="text-2xl font-bold mb-4">5. Monitoring and Enforcement</h2>
          <p className="mb-4">
            We reserve the right to monitor usage patterns and investigate any suspected violations of this Fair Usage Policy. If we determine that your usage violates this policy, we may take actions including, but not limited to:
          </p>
          <ul className="list-disc pl-6 mb-4" style={{ listStyleType: 'disc', paddingLeft: '20px' }}>
            <li>Issuing a warning</li>
            <li>Temporarily suspending your account</li>
            <li>Permanently terminating your account</li>
            <li>Taking legal action if necessary</li>
          </ul>

          <h2 className="text-2xl font-bold mb-4">6. Changes to the Policy</h2>
          <p className="mb-4">
            We may update this Fair Usage Policy from time to time. Any changes will be posted on our website, and significant changes will be communicated to users through appropriate channels.
          </p>

          <h2 className="text-2xl font-bold mb-4">7. Contact Us</h2>
          <p className="mb-4">
            If you have any questions about this Fair Usage Policy, please contact us at hello@file.energy.
          </p>

          <p className="mt-8">Last updated: {new Date().toLocaleDateString()}</p>
        </div>
      </section>
    </BasePage>
  );
}