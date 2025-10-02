import PayPalIcon from "@components/icons/PayPalIcon"
import StripIcon from "@components/icons/StripIcon"
import { useSettings } from "../../../hooks"
import { useUserInvoices } from "../../../hooks/account"
import { datetimeFormat } from "../../../utils"

export default function InvoicesPage()
{
    const { invoices } = useUserInvoices()
    const { settings } = useSettings()
    console.log(invoices)
    return (
        <div>
            <h1 className="h3 pb-5">Invoices</h1>

            <table className="table">
                <thead>
                    <tr>
                        <th>#ID</th>
                        <th>amount</th>
                        <th>gateway</th>
                        <th>status</th>
                        <th>paid at</th>
                        <th>created at</th>
                    </tr>
                </thead>
                <tbody>
                    {invoices?.map((invoice, i) => {
                        return (
                            <tr key={i}>
                                <td><a href={`https://file-energy-api.vercel.app/api/get-invoice/${invoice.invoice_id}`} className="underline" style={{textDecoration: 'underline'}} target="_blank">{invoice.invoice_id}</a></td>
                                <td>{settings.CURRENCY_SYMBOL}{invoice.amount}</td>
                                <td>
                                    <>
                                        {invoice.payment_gateway === "" && "-"}
                                        {invoice.payment_gateway === "PAYPAL" ? (
                                            <PayPalIcon height={25} />
                                        ) : (invoice.payment_gateway === "STRIPE" &&
                                            <StripIcon height={20} />
                                        )}
                                    </>
                                </td>
                                <td>{invoice.paid_at ? (
                                    <span className="badge text-bg-success">paid</span>
                                ) : (
                                    <span className="badge text-bg-warning">not paid</span>
                                )}</td>
                                <td>{invoice.paid_at ? datetimeFormat(invoice.paid_at) : "-"}</td>
                                <td>{datetimeFormat(invoice.created_at)}</td>
                            </tr>
                        )
                    })}
                </tbody>
            </table>
        </div>
    )
}
