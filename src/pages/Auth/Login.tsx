import { Box, Typography, TextField, Button, Divider, Paper, Link, IconButton, InputAdornment, CircularProgress, } from "@mui/material";
import { useState } from "react";
import signupimg from "../../assets/images/auth/signup.png"
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { yupResolver } from "@hookform/resolvers/yup";
import { Controller, useForm } from "react-hook-form";
import { LoginYupValidation } from "../../Service/validation/auth.validation";
import { useAppDispatch, useAppSeletor } from "../../Hooks/utils/redux";
import { login } from "../../Hooks/Redux-Toolkit/Slice/auth.slice";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
// import Cookies from "js-cookie";




const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const dispatch = useAppDispatch();
  const { loading, error, role, token } = useAppSeletor((state) => state.auth)
  console.log("loading", "error", "role", "token", loading, error, role, token);

  const navigate = useNavigate()

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(LoginYupValidation),
    defaultValues: {
      email: "",
      password: "",
    },
  });



  const handlelogin = async (data: { email: string, password: string }) => {
    console.log("data from login page", data);

    try {
      const response = await dispatch(login(data)).unwrap();
      console.log("from login page", response);
      toast.success(response.message);

      if (response.user.role === "admin") {
        console.log("login role", role);
        navigate("/admin");
      } else {
        navigate("/");
      }
      // Cookies.set("role", "admin")
      // const userRole = response.role;
      // console.log("userrole from login", userRole);
      // if (userRole === "admin") {
      //   navigate("/admin/category");
      // } else {
      //   navigate("/");
      // }

      // navigate("/")
      reset()
    } catch (error: any) {
      console.log(error);
      toast.error(error || "Login failed");
    }
  }

  // useEffect(() => {
  //   if (role === "admin") {
  //     navigate("/admin")
  //   }
  // }, [role, navigate])




  return (
    <Box sx={{
      display: "flex",
      minHeight: "100vh",
      px: 8,
      py: 6,
      // gap: 6,
    }}>
      {/* LEFT SIDE */}
      <Box
        sx={{
          flex: 1,
          position: "relative",
          backgroundImage: `linear-gradient(
          rgba(0,0,0,0.45),
          rgba(0,0,0,0.45)
        ),
        url(${signupimg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: { xs: "none", md: "flex" },
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Typography variant="h2" sx={{ px: 6 }}>
          Welcome
          <br />
          Back!
        </Typography>
      </Box>

      {/* RIGHT SIDE */}
      <Box
        sx={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          // bgcolor: "background.paper",
        }}
      >
        <Paper
          // elevation={0}
          sx={{
            width: "80%",
            maxWidth: 450,
            p: 4,
            border: "none",
          }}
        >
          <Typography variant="h3" mb={1}>
            Log In
          </Typography>

          <Typography variant="body1" mb={3}>
            Log in with your data that you entered during Your registration
          </Typography>

          <form onSubmit={handleSubmit(handlelogin)}>
            {/* Email */}
            <Box mt={2}>
              <Typography variant="h6">Email</Typography>
              <Controller
                name="email"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    placeholder="Enter your email"
                    size="small"
                    error={!!errors.email}
                    helperText={errors.email?.message}
                  />
                )}
              />
            </Box>

            {/* Password */}
            <Box mt={2}>
              <Typography variant="h6">Password</Typography>
              <Controller
                name="password"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    size="small"
                    error={!!errors.password}
                    helperText={errors.password?.message}
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={() => setShowPassword(!showPassword)}
                            edge="end"
                          >
                            {showPassword ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                  />
                )}
              />
            </Box>

            {/*Forgot */}
            <Box
              mt={2}
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
              }}
            >

              <Link href="#" underline="hover" fontSize={14}>
                Forgot password?
              </Link>
            </Box>

            {/* login Account */}
            <Button
              type="submit"
              variant="contained"
              color="primary"
              fullWidth
              disabled={loading}
              sx={{ mt: 2, py: 1.2 }}
            >
              {loading ? <CircularProgress size={20} sx={{ color: "primary.main" }} /> : "Log In"}
            </Button>

            {error && (
              <Typography color="error" mt={2} fontSize={14}>
                {error}
              </Typography>
            )}
          </form>
          <Divider sx={{ my: 3, color: "text.secondary" }}>OR</Divider>

          {/* Google Button */}
          {/* <Button
            variant="outlined"
            fullWidth
            sx={{
              py: 1.2,
              borderColor: "#000",
              color: "#000",
            }}
          >
            Sign up with Google
          </Button> */}

          <Typography variant="body1" textAlign="center" mt={2}>
            Don’t have an account?
            <Link href="#" underline="hover">
              Create account
            </Link>
          </Typography>
        </Paper>
      </Box>
    </Box>
  );
};

export default Login