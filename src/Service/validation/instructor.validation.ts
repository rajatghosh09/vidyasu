import * as yup from "yup";

export const instructorValidation = yup.object({
    name: yup.string().required("name is required"),
    phone: yup.string().required("phone is required"),
    email: yup.string().required("email is required"),
    password: yup.string().required("password is required"),
    bio: yup.string().required("bio is required"),
});
