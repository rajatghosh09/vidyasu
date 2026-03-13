import * as yup from "yup";

export const CourseValidation = yup.object({
  coursename: yup.string().required("Course name is required"),
  title: yup.string().required("Title is required"),
  price: yup.string().required("Price is required"),
  image: yup.mixed().optional()
});
