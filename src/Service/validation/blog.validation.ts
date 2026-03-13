import * as yup from "yup";

export const blogValidation = yup.object({
  title: yup.string().required("Title is required"),
  description: yup.string().required("description is required"),
  image: yup.mixed().optional()
});
