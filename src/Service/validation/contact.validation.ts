import * as yup from "yup";

export const contactValidation = yup.object({
    name: yup.string().required("name is required"),
    email: yup.string().required("email is required"),
    subject: yup.string().required("subject is required"),
    message: yup.string().required("message is required"),
});
