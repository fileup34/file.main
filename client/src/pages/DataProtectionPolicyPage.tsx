import BasePage from "./layouts/BasePage";

export default function DataProtectionPolicyPage() {
  return (
    <BasePage>
      <section className="relative pb-150 pt-10 max-md:mb-25">
        <div className="container">
          <h1 className="text-4xl font-bold mb-8">Data Protection Policy</h1>

          <p className="mb-4">
            <strong>Effective Date:</strong> May 15, 2025<br />
            <strong>Company:</strong> Brainboo Ltd<br />
            <strong>Website:</strong> <a href="https://file.energy" className="text-blue-600 underline">https://file.energy</a><br />
            <strong>Jurisdiction:</strong> United Kingdom and European Union
          </p>

          <h2 className="text-2xl font-bold mb-4">1. Purpose and Scope</h2>
          <p className="mb-4">
            This Data Protection Policy ("Policy") is adopted by Brainboo Ltd ("Company", "we", "us", or "our") and sets forth the principles, responsibilities, and operational procedures for the processing of personal data in accordance with:
          </p>
          <ul className="list-disc pl-6 mb-4">
            <li>Regulation (EU) 2016/679 – the General Data Protection Regulation (GDPR);</li>
            <li>UK General Data Protection Regulation (UK GDPR);</li>
            <li>The Data Protection Act 2018 (UK);</li>
            <li>Other applicable data protection legislation in jurisdictions where we operate.</li>
          </ul>
          <p className="mb-4">
            This Policy applies to all personal data processed by us in the context of:
          </p>
          <ul className="list-disc pl-6 mb-4">
            <li>Use of the platform <a href="https://file.energy" className="text-blue-600 underline">https://file.energy</a>;</li>
            <li>Provision of AI-powered document services, data parsing tools, and intelligent automation;</li>
            <li>Interaction with customers, suppliers, contractors, and data subjects in general.</li>
          </ul>

          <h2 className="text-2xl font-bold mb-4">2. Definitions</h2>
          <ul className="list-disc pl-6 mb-4">
            <li><strong>Personal Data:</strong> Any information relating to an identified or identifiable natural person.</li>
            <li><strong>Data Subject:</strong> An individual whose personal data is processed.</li>
            <li><strong>Processing:</strong> Any operation performed on personal data, whether automated or not (e.g., collection, storage, use, transmission, deletion).</li>
            <li><strong>Controller:</strong> The natural or legal person that determines the purposes and means of processing personal data.</li>
            <li><strong>Processor:</strong> A third party processing personal data on behalf of the controller.</li>
            <li><strong>Third Country:</strong> Any country outside the European Economic Area (EEA).</li>
            <li><strong>Special Categories of Personal Data:</strong> Data relating to racial or ethnic origin, political opinions, religious beliefs, trade union membership, health, sex life, or criminal convictions.</li>
          </ul>

          <h2 className="text-2xl font-bold mb-4">3. Legal Bases for Processing</h2>
          <p className="mb-4">
            We ensure that each processing operation is grounded in a valid legal basis under Article 6 (and Article 9, where applicable) of the GDPR:
          </p>
          <ul className="list-disc pl-6 mb-4">
            <li><strong>Consent (Art. 6.1.a):</strong> For marketing communications, newsletter subscriptions, and voluntary data submission.</li>
            <li><strong>Performance of a Contract (Art. 6.1.b):</strong> For user account management, billing, and service delivery.</li>
            <li><strong>Legal Obligation (Art. 6.1.c):</strong> For compliance with tax, anti-fraud, and regulatory obligations.</li>
            <li><strong>Legitimate Interests (Art. 6.1.f):</strong> For platform security, analytics, service improvement, or legal claims, unless overridden by data subject interests.</li>
          </ul>

          <h2 className="text-2xl font-bold mb-4">4. Categories of Data Collected</h2>
          <p className="mb-4">We may collect the following categories of data:</p>
          <ul className="list-disc pl-6 mb-4">
            <li><strong>User Identification Data:</strong> Full name, email address, country of residence, IP address;</li>
            <li><strong>Technical Data:</strong> Device identifiers, browser type, operating system, screen resolution, and logs;</li>
            <li><strong>Usage Data:</strong> Access logs, user behavior, service interaction history;</li>
            <li><strong>Payment Data:</strong> Encrypted tokens, billing references (no storage of full payment credentials);</li>
            <li><strong>Support and Communication Data:</strong> Requests submitted via email or contact forms, chat transcripts.</li>
          </ul>

          <h2 className="text-2xl font-bold mb-4">5. Processing Purposes</h2>
          <p className="mb-4">Data is processed strictly for the following purposes:</p>
          <ul className="list-disc pl-6 mb-4">
            <li>Platform access, registration, and authentication;</li>
            <li>Delivery of AI-generated content and API services;</li>
            <li>Customer support and ticket handling;</li>
            <li>Fraud detection and misuse prevention;</li>
            <li>Compliance with statutory obligations;</li>
            <li>Analytics and platform optimization.</li>
          </ul>

          <h2 className="text-2xl font-bold mb-4">6. Data Minimisation and Accuracy</h2>
          <p className="mb-4">
            We implement a data minimisation approach, ensuring that only the minimum amount of personal data necessary is collected and stored. We take reasonable steps to ensure data is:
          </p>
          <ul className="list-disc pl-6 mb-4">
            <li>Accurate;</li>
            <li>Up-to-date;</li>
            <li>Erased or rectified without delay upon request.</li>
          </ul>

          <h2 className="text-2xl font-bold mb-4">7. Retention Periods</h2>
          <p className="mb-4">Personal data is retained according to the following criteria:</p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full border-collapse border border-gray-300">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border border-gray-300 px-4 py-2 text-left">Data Category</th>
                  <th className="border border-gray-300 px-4 py-2 text-left">Retention Period</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Account data</td>
                  <td className="border border-gray-300 px-4 py-2">6 years after account closure</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Technical and log data</td>
                  <td className="border border-gray-300 px-4 py-2">Up to 12 months unless legally required</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Support requests</td>
                  <td className="border border-gray-300 px-4 py-2">3 years from last correspondence</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Legal or transactional data</td>
                  <td className="border border-gray-300 px-4 py-2">As long as required by applicable law</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mb-4">Upon expiry of the retention period, data is securely erased or anonymized.</p>

          <h2 className="text-2xl font-bold mb-4">8. Security Measures</h2>
          <p className="mb-4">
            We implement the following technical and organizational measures (TOMs) to ensure data integrity and confidentiality:
          </p>
          <ul className="list-disc pl-6 mb-4">
            <li>Data encryption in transit and at rest using AES-256 and TLS 1.2+;</li>
            <li>Role-based access controls (RBAC) and user privilege restrictions;</li>
            <li>Multi-factor authentication (MFA) for administrative access;</li>
            <li>Firewalls, intrusion detection systems (IDS), and anti-malware protection;</li>
            <li>Regular security audits and vulnerability assessments;</li>
            <li>Data backup and disaster recovery protocols;</li>
            <li>Segmentation of AI model training to exclude identifiable data.</li>
          </ul>

          <h2 className="text-2xl font-bold mb-4">9. AI-Specific Data Handling</h2>
          <p className="mb-4">As our platform incorporates AI technologies, we have implemented safeguards to:</p>
          <ul className="list-disc pl-6 mb-4">
            <li>Prevent ingestion of personal data during training;</li>
            <li>Filter, redact, or pseudonymize any sensitive or identifiable input data;</li>
            <li>Log AI outputs for abuse prevention, without associating with specific users;</li>
            <li>Ensure that generated content is subject to post-processing validation and, where applicable, manual review.</li>
          </ul>
          <p className="mb-4">
            We strictly prohibit use of our tools for profiling or automated decision-making without explicit user consent.
          </p>

          <h2 className="text-2xl font-bold mb-4">10. Data Subject Rights</h2>
          <p className="mb-4">Under GDPR, users are entitled to exercise the following rights:</p>
          <ul className="list-disc pl-6 mb-4">
            <li><strong>Access</strong> – Request a copy of their personal data;</li>
            <li><strong>Rectification</strong> – Request corrections to inaccurate data;</li>
            <li><strong>Erasure</strong> – Request deletion of their personal data;</li>
            <li><strong>Restriction</strong> – Limit processing in specific circumstances;</li>
            <li><strong>Portability</strong> – Receive personal data in machine-readable format;</li>
            <li><strong>Objection</strong> – Object to processing based on legitimate interests;</li>
            <li><strong>Withdrawal of Consent</strong> – Where processing is based on consent;</li>
            <li><strong>Lodge a Complaint</strong> – With a supervisory authority.</li>
          </ul>
          <p className="mb-4">
            All requests can be submitted to: <a href="mailto:privacy@file.energy" className="text-blue-600 underline">privacy@file.energy</a>. We aim to respond within 30 calendar days.
          </p>

          <h2 className="text-2xl font-bold mb-4">11. Subprocessors and International Transfers</h2>
          <p className="mb-4">We may engage subprocessors for services such as:</p>
          <ul className="list-disc pl-6 mb-4">
            <li>Cloud hosting (e.g., AWS, Azure);</li>
            <li>Email delivery;</li>
            <li>Analytics (e.g., Plausible, Matomo, or GDPR-compliant Google Analytics alternatives).</li>
          </ul>
          <p className="mb-4">All subprocessors are subject to:</p>
          <ul className="list-disc pl-6 mb-4">
            <li>A Data Processing Agreement (DPA);</li>
            <li>Security and confidentiality obligations;</li>
            <li>Adequacy Decision or Standard Contractual Clauses (SCCs) where international data transfers are involved.</li>
          </ul>
          <p className="mb-4">We maintain a full subprocessors list upon request.</p>

          <h2 className="text-2xl font-bold mb-4">12. Cookies and Tracking</h2>
          <p className="mb-4">We use essential cookies for functionality and optional cookies for analytics:</p>
          <ul className="list-disc pl-6 mb-4">
            <li>All cookies are classified and described in our Cookie Policy;</li>
            <li>Consent is collected using a compliant cookie banner;</li>
            <li>Users may opt out at any time and manage preferences via their browser or platform settings.</li>
          </ul>

          <h2 className="text-2xl font-bold mb-4">13. Data Breach Response Plan</h2>
          <p className="mb-4">In the event of a personal data breach:</p>
          <ul className="list-disc pl-6 mb-4">
            <li>Internal escalation is immediate (within 12 hours);</li>
            <li>A risk assessment is performed to determine the impact on rights and freedoms;</li>
            <li>The supervisory authority will be notified within 72 hours if required;</li>
            <li>Affected individuals will be informed if the risk is high.</li>
          </ul>
          <p className="mb-4">A breach log is maintained for regulatory review.</p>

          <h2 className="text-2xl font-bold mb-4">14. Roles and Responsibilities</h2>
          <p className="mb-4">
            <strong>Data Controller:</strong> Brainboo Ltd<br />
            <strong>Data Protection Officer (DPO):</strong><br />
            Email: <a href="mailto:dpo@file.energy" className="text-blue-600 underline">dpo@file.energy</a><br />
            Mailing Address: 50 Gilbert Road, Smethwick, B66 4PY, UK
          </p>
          <p className="mb-4">
            All staff are trained on this policy and bound by confidentiality and security obligations.
          </p>

          <h2 className="text-2xl font-bold mb-4">15. Review and Updates</h2>
          <p className="mb-4">This policy is reviewed annually and may be updated in response to:</p>
          <ul className="list-disc pl-6 mb-4">
            <li>Regulatory changes;</li>
            <li>Internal audit findings;</li>
            <li>Technological advancements.</li>
          </ul>
          <p className="mb-4">
            The latest version is always available at: <a href="https://file.energy/data-protection-policy" className="text-blue-600 underline">https://file.energy/data-protection-policy</a>
          </p>

          <p className="mt-8">
            Last updated: May 15, 2025
          </p>
        </div>
      </section>
    </BasePage>
  );
}
