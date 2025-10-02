import { useState, useEffect } from "react";
import { useFormik } from "formik";
import { useUser } from "../../../hooks/auth";
import * as Yup from "yup";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { toastFormikErrors } from "../../../utils";
import { faFloppyDisk } from "@fortawesome/free-solid-svg-icons";
import SuperButton from "../../../components/SuperButton";
import { updateAccountDetails, getUser } from "../../../api/account"; // Make sure getUser is imported
import { toast } from "react-toastify";

export default function AccountDetailsPage() {
    const { user, setUser } = useUser();
    const [addressData, setAddressData] = useState({
        addressLine1: "",
        city: "",
        postcode: "",
        country: ""
    });

    useEffect(() => {
        async function fetchUserAddress() {
            try {
                const data = await getUser(user.id);
                setAddressData({
                    addressLine1: data.addressLine1 || "",
                    city: data.city || "",
                    postcode: data.postcode || "",
                    country: data.country || ""
                });
            } catch (error) {
                console.error("Failed to fetch user address data:", error);
                toast.error("Failed to fetch address details.");
            }
        }
        
        fetchUserAddress();
    }, [user.id]);

    const formik = useFormik({
        initialValues: {
            username: user.username,
            email: user.email,
            addressLine1: addressData.addressLine1,
            city: addressData.city,
            postcode: addressData.postcode,
            country: addressData.country
        },
        validationSchema: Yup.object({
            username: Yup.string().required("Username is required").min(4, "The username must be 4 characters or more.").max(20, "The username must be 4 characters or more (max 20 characters)!"),
            email: Yup.string().email("Invalid email address."),
            addressLine1: Yup.string(),
            city: Yup.string(),
            postcode: Yup.string(),
            country: Yup.string()
        }),
        enableReinitialize: true,
        onSubmit: (values) => {
            updateAccountDetails({ ...values, id: user.id } ).then((data) => {
                if (data?.errors) {
                    toast.error(data?.message);
                } else {
                    //setUser(data.user);
                    toast.success(data.message);
                }
            }).catch(err => {
                toast.error(err.message || 'Failed to update account details');
            }).finally(() => {
                formik.setSubmitting(false);
            });
        }
    });

    return (
        <div>
            <h1 className="h3 mb-5">Profile</h1>

            <form onSubmit={formik.handleSubmit}>
                <div className="mb-4">
                    <label htmlFor="username">Username:</label>
                    <input type="text" className="form-control" placeholder="e.g. John" id="username" {...formik.getFieldProps("username")} />
                </div>

                <div className="mb-4">
                    <label htmlFor="email">Email:</label>
                    <input type="text" className="form-control" placeholder="e.g. john@gmail.com" id="email" {...formik.getFieldProps('email')} />
                </div>

                <div className="mb-4">
                    <label htmlFor="addressLine1">Address Line 1:</label>
                    <input type="text" className="form-control" placeholder="e.g. 123 Main St" id="addressLine1" {...formik.getFieldProps('addressLine1')} />
                </div>

                <div className="mb-4">
                    <label htmlFor="city">City:</label>
                    <input type="text" className="form-control" placeholder="e.g. New York" id="city" {...formik.getFieldProps('city')} />
                </div>

                <div className="mb-4">
                    <label htmlFor="postcode">Postcode:</label>
                    <input type="text" className="form-control" placeholder="e.g. 10001" id="postcode" {...formik.getFieldProps('postcode')} />
                </div>

                <div className="mb-4">
                    <label htmlFor="country">Country:</label>
                    <input type="text" className="form-control" placeholder="e.g. USA" id="country" {...formik.getFieldProps('country')} />
                </div>

                <SuperButton type="submit" disabled={formik.isSubmitting} isLoading={formik.isSubmitting} className="btn btn-primary" onClick={() => toastFormikErrors(formik.errors)}>
                    <FontAwesomeIcon icon={faFloppyDisk} /> Save
                </SuperButton>
            </form>
        </div>
    );
}
