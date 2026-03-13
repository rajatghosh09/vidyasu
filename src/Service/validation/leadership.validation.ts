import * as yup from "yup";

export const leadershipValidation = yup.object({
  name: yup.string().required("name is required"),
  department: yup.string().required("department is required"),
  image: yup.mixed().optional()
});
