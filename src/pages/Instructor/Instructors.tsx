// import { Box, Button, Container, Divider, Stack, TextField, Typography } from "@mui/material";
// import { useForm } from "react-hook-form";
// import instructorImg from "../../assets/images/instructors/img1.png";
// import formleftImg from "../../assets/images/instructors/img2.png";
// import ArrowRightAltIcon from '@mui/icons-material/ArrowRightAlt';
// import { useAppDispatch, useAppSeletor } from "../../Hooks/utils/redux";
// import { yupResolver } from "@hookform/resolvers/yup";
// import { instructorValidation } from "../../Service/validation/instructor.validation";
// import { submitInstructor } from "../../Hooks/Redux-Toolkit/Slice/becomeinstructor.slice";



// const Instructor = () => {

//     const dispatch = useAppDispatch();
//     const { item, loading, error } = useAppSeletor((state) => state.instructor);

//     const {
//         register,
//         handleSubmit,
//         formState: { errors },
//     } = useForm({
//         resolver: yupResolver(instructorValidation),
//         defaultValues: {
//             name: "",
//             phone: "",
//             password: "",
//             email: "",
//             bio: ""
//         }
//     });

//     const onSubmit = (e: React.FormEvent) => {
//         e.preventDefault();
//         dispatch(submitInstructor());
//     };


//     return (
//         <Box bgcolor="secondary.main" py={12}>
//             <Container maxWidth="lg">
//                 {/* heading */}
//                 <Stack spacing={4} alignItems="center">
//                     <Typography variant="h3" textAlign="center">
//                         How to
//                         <br />
//                         Become an Instructor
//                     </Typography>

//                     <Stack direction="row" spacing={4} alignItems="center">
//                         <Typography variant="body1" color="text.secondary">
//                             Become an Instructor
//                         </Typography>
//                         <Typography variant="body1" color="text.secondary">
//                             Instructor Rules
//                         </Typography>
//                         <Typography variant="body1" color="text.secondary">
//                             Start with Courses
//                         </Typography>
//                     </Stack>

//                     <Divider sx={{ width: "100%", maxWidth: 900 }} />
//                 </Stack>


//                 <Stack
//                     direction={{ xs: "column", md: "row" }}
//                     spacing={10}
//                     my={10}
//                     alignItems="center"
//                 >
//                     {/* left content */}
//                     <Stack spacing={4} maxWidth={520}>
//                         <Typography variant="h6">
//                             Become an Instructor
//                         </Typography>

//                         <Stack spacing={1}>
//                             <Typography variant="subtitle1">
//                                 Plan your course
//                             </Typography>
//                             <Typography variant="body1">
//                                 Lorem ipsum dolor sit amet consectetur. Mauris sapien enim amet
//                                 urna. Eget a at vulputate egestas feugiat tincidunt. Posuere
//                                 facilisis fermentum ipsum turpis cursus non.
//                             </Typography>
//                         </Stack>

//                         <Stack spacing={1}>
//                             <Typography variant="subtitle1">
//                                 How we help you
//                             </Typography>
//                             <Typography variant="body1">
//                                 Lorem ipsum dolor sit amet consectetur. Mauris sapien enim amet
//                                 urna. Eget a at vulputate egestas feugiat tincidunt. Posuere
//                                 facilisis fermentum ipsum turpis cursus non.
//                             </Typography>
//                         </Stack>
//                     </Stack>

//                     {/* RIGHT content */}
//                     <Box
//                         component="img"
//                         src={instructorImg}
//                         alt="Become Instructor"
//                         sx={{
//                             maxWidth: 420,
//                             width: "100%",
//                         }}
//                     />
//                 </Stack>




//                 {/* form start */}
//                 <Stack
//                     direction={{ xs: "column", md: "row" }}
//                     spacing={8}
//                     p={2}
//                     bgcolor="#F3F4F9"
//                     alignItems="center"
//                 >
//                     <Box
//                         component="img"
//                         src={formleftImg}
//                         alt="Become Instructor"
//                         sx={{
//                             // width: { xs: "50%", md: 420 },
//                             // borderRadius: 3,
//                             objectFit: "cover",
//                         }}
//                     />

//                     {/* form */}
//                     <Box flex={1}>
//                         <Stack spacing={4}>
//                             <Box>
//                                 <Typography variant="h6">
//                                     Become an instructor
//                                 </Typography>
//                                 <Typography variant="body1" color="#000">
//                                     Discover a supportive community of online instructors.
//                                 </Typography>
//                             </Box>

//                             <Stack
//                                 component="form"
//                                 spacing={3}
//                                 onSubmit={handleSubmit(onSubmit)}
//                             >
//                                 {/* ROW 1 */}
//                                 {/* <Stack direction={{ xs: "column", md: "row" }} spacing={3}>
//                                     <TextField
//                                         label="User name"
//                                         fullWidth
//                                         {...register("username", { required: "Username is required" })}
//                                         error={!!errors.username}
//                                         helperText={errors.username?.message}
//                                     />

//                                     <TextField
//                                         label="Phone number"
//                                         fullWidth
//                                         {...register("phone", { required: "Phone number is required" })}
//                                         error={!!errors.phone}
//                                         helperText={errors.phone?.message}
//                                     />
//                                 </Stack> */}
//                                 <form onSubmit={handleSubmit}>
//                                     <TextField
//                                         value={name}
//                                         onChange={(e) =>
//                                             dispatch(
//                                                 updateField({
//                                                     field: "name",
//                                                     value: e.target.value,
//                                                 })
//                                             )
//                                         }
//                                     />

//                                     <TextField
//                                         value={phone}
//                                         onChange={(e) => setPhone(e.target.value)}
//                                         label="Phone"
//                                         fullWidth
//                                     />

//                                     <TextField
//                                         value={email}
//                                         onChange={(e) => setEmail(e.target.value)}
//                                         label="Email"
//                                         fullWidth
//                                     />

//                                     <TextField
//                                         value={password}
//                                         onChange={(e) => setPassword(e.target.value)}
//                                         label="Password"
//                                         type="password"
//                                         fullWidth
//                                     />

//                                     <TextField
//                                         value={bio}
//                                         onChange={(e) => setBio(e.target.value)}
//                                         label="Bio"
//                                         multiline
//                                         rows={4}
//                                         fullWidth
//                                     />

//                                     <Button type="submit" variant="contained">
//                                         Become an Instructor
//                                     </Button>
//                                 </form>

//                                 {/* ROW 2 */}
//                                 <Stack direction={{ xs: "column", md: "row" }} spacing={3}>
//                                     <TextField
//                                         label="Email address"
//                                         fullWidth
//                                         {...register("email", {
//                                             required: "Email is required",
//                                             pattern: {
//                                                 value: /^\S+@\S+$/i,
//                                                 message: "Invalid email",
//                                             },
//                                         })}
//                                         error={!!errors.email}
//                                         helperText={errors.email?.message}
//                                     />

//                                     <TextField
//                                         label="Password"
//                                         type="password"
//                                         fullWidth
//                                         {...register("password", {
//                                             required: "Password is required",
//                                             minLength: {
//                                                 value: 6,
//                                                 message: "Minimum 6 characters",
//                                             },
//                                         })}
//                                         error={!!errors.password}
//                                         helperText={errors.password?.message}
//                                     />
//                                 </Stack>

//                                 <TextField
//                                     label="Bio"
//                                     multiline
//                                     rows={4}
//                                     fullWidth
//                                     {...register("bio")}
//                                 />

//                                 <Button
//                                     type="submit"
//                                     variant="contained"
//                                     color="primary"
//                                     sx={{ width: "fit-content", px: 4 }}
//                                 >
//                                     Become an instructor <ArrowRightAltIcon />
//                                 </Button>
//                             </Stack>
//                         </Stack>
//                     </Box>
//                 </Stack>

//             </Container>
//         </Box>
//     );
// };

// export default Instructor;


import {
  Box,
  Button,
  Container,
  Divider,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { useForm } from "react-hook-form";
import instructorImg from "../../assets/images/instructors/img1.png";
import formleftImg from "../../assets/images/instructors/img2.png";
import ArrowRightAltIcon from "@mui/icons-material/ArrowRightAlt";
import { useAppDispatch, useAppSeletor } from "../../Hooks/utils/redux";
import { yupResolver } from "@hookform/resolvers/yup";
import { instructorValidation } from "../../Service/validation/instructor.validation";
import { submitInstructor } from "../../Hooks/Redux-Toolkit/Slice/becomeinstructor.slice";

const Instructor = () => {
  const dispatch = useAppDispatch();
  const { loading } = useAppSeletor((state) => state.instructor);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(instructorValidation),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      password: "",
      bio: "",
    },
  });

  const onSubmit = (data: any) => {
    dispatch(submitInstructor(data));
    reset();
  };

  return (
    <Box bgcolor="secondary.main" py={12}>
      <Container maxWidth="lg">

        {/* Heading */}
        <Stack spacing={4} alignItems="center">
          <Typography variant="h3" textAlign="center">
            How to <br /> Become an Instructor
          </Typography>

          <Stack direction="row" spacing={4}>
            <Typography variant="body1">Become an Instructor</Typography>
            <Typography variant="body1">Instructor Rules</Typography>
            <Typography variant="body1">Start with Courses</Typography>
          </Stack>

          <Divider sx={{ width: "100%", maxWidth: 900 }} />
        </Stack>

        {/* Content Section */}
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={10}
          my={10}
          alignItems="center"
        >
          <Stack spacing={4} maxWidth={520}>
            <Typography variant="h6">Become an Instructor</Typography>

            <Stack spacing={1}>
              <Typography variant="subtitle1">Plan your course</Typography>
              <Typography variant="body1">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
              </Typography>
            </Stack>

            <Stack spacing={1}>
              <Typography variant="subtitle1">How we help you</Typography>
              <Typography variant="body1">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
              </Typography>
            </Stack>
          </Stack>

          <Box
            component="img"
            src={instructorImg}
            alt="Become Instructor"
            sx={{ maxWidth: 420, width: "100%" }}
          />
        </Stack>

        {/* Form Section */}
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={8}
          p={4}
          bgcolor="#F3F4F9"
          borderRadius={3}
          alignItems="center"
        >
          <Box
            component="img"
            src={formleftImg}
            alt="Form"
            sx={{ maxWidth: 400, width: "100%" }}
          />

          <Box flex={1}>
            <Stack spacing={4}>

              <Box>
                <Typography variant="h6">
                  Become an instructor
                </Typography>
                <Typography variant="body1">
                  Discover a supportive community of online instructors.
                </Typography>
              </Box>

              <Stack
                component="form"
                spacing={3}
                onSubmit={handleSubmit(onSubmit)}
              >
                {/* Row 1 */}
                <Stack direction={{ xs: "column", md: "row" }} spacing={3}>
                  <TextField
                    label="User name"
                    fullWidth
                    {...register("name")}
                    error={!!errors.name}
                    helperText={errors.name?.message}
                  />

                  <TextField
                    label="Phone number"
                    fullWidth
                    {...register("phone")}
                    error={!!errors.phone}
                    helperText={errors.phone?.message}
                  />
                </Stack>

                {/* Row 2 */}
                <Stack direction={{ xs: "column", md: "row" }} spacing={3}>
                  <TextField
                    label="Email address"
                    fullWidth
                    {...register("email")}
                    error={!!errors.email}
                    helperText={errors.email?.message}
                  />

                  <TextField
                    label="Password"
                    type="password"
                    fullWidth
                    {...register("password")}
                    error={!!errors.password}
                    helperText={errors.password?.message}
                  />
                </Stack>

                <TextField
                  label="Bio"
                  multiline
                  rows={4}
                  fullWidth
                  {...register("bio")}
                  error={!!errors.bio}
                  helperText={errors.bio?.message}
                />

                <Button
                  type="submit"
                  variant="contained"
                  disabled={loading}
                  sx={{ width: "fit-content", px: 4 }}
                >
                  {loading ? "Submitting..." : "Become an Instructor"}
                  <ArrowRightAltIcon />
                </Button>
              </Stack>

            </Stack>
          </Box>
        </Stack>

      </Container>
    </Box>
  );
};

export default Instructor;