import * as yup from "yup";

export const SignupYupValidation = yup.object({
    firstname: yup.string().required("Firstname is required"),
    lastname: yup.string().required("Lastname is required"),
    email: yup.string().email("invalid email").required("Email is required"),
    password: yup.string().required("Password is required"),
});

export const LoginYupValidation = yup.object({
    email: yup.string().email("invalid email").required("Email is required"),
    password: yup.string().required("Password is required"),
});