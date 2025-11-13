import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import "bootstrap/dist/css/bootstrap.min.css";

const ContactForm = () => {
  const [submitted, setSubmitted] = useState(false);

  // Validation Schema
  const validationSchema = Yup.object({
    email: Yup.string()
      .email("Invalid email format")
      .required("Email is required"),
    firstName: Yup.string().required("First Name is required"),
    lastName: Yup.string().required("Last Name is required"),
    message: Yup.string()
      .min(10, "Message must be at least 10 characters")
      .max(500, "Message cannot exceed 500 characters")
      .required("Message is required"),
  });

  return (
    <div className="container mt-5">
      <div className="card shadow p-4">
        <h2 className="mb-4 text-center">Contact Us</h2>

        {submitted && (
          <div className="alert alert-success text-center">
            Thanks! We will get to you soon.
          </div>
        )}

        <Formik
          initialValues={{
            email: "",
            firstName: "",
            lastName: "",
            phone: "",
            message: "",
          }}
          validationSchema={validationSchema}
          onSubmit={(values, { resetForm }) => {
            console.log("Form Data:", values);
            setSubmitted(true);
            resetForm();
            setTimeout(() => setSubmitted(false), 4000);
          }}
        >
          {({ setFieldValue, values }) => (
            <Form>
              {/* Email */}
              <div className="mb-3">
                <label className="form-label">Email Address</label>
                <Field name="email" type="email" className="form-control" />
                <ErrorMessage
                  name="email"
                  component="div"
                  className="text-danger small"
                />
              </div>

              {/* First Name */}
              <div className="mb-3">
                <label className="form-label">First Name</label>
                <Field name="firstName" type="text" className="form-control" />
                <ErrorMessage
                  name="firstName"
                  component="div"
                  className="text-danger small"
                />
              </div>

              {/* Last Name */}
              <div className="mb-3">
                <label className="form-label">Last Name</label>
                <Field name="lastName" type="text" className="form-control" />
                <ErrorMessage
                  name="lastName"
                  component="div"
                  className="text-danger small"
                />
              </div>

              {/* Phone (Optional with package) */}
              <div className="mb-3">
                <label className="form-label">Phone Number (Optional)</label>
                <PhoneInput
                  country={"us"}
                  value={values.phone}
                  onChange={(phone) => setFieldValue("phone", phone)}
                  inputClass="form-control"
                />
              </div>

              {/* Message */}
              <div className="mb-3">
                <label className="form-label">Message</label>
                <Field
                  as="textarea"
                  name="message"
                  rows="4"
                  className="form-control"
                />
                <ErrorMessage
                  name="message"
                  component="div"
                  className="text-danger small"
                />
              </div>

              {/* Submit */}
              <div className="d-grid">
                <button type="submit" className="btn btn-primary">
                  Submit
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default ContactForm;
