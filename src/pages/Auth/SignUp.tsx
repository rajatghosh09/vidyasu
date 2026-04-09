import { Box, Typography, TextField, Button, Checkbox, FormControlLabel, Divider, Paper, Link, IconButton, InputAdornment, CircularProgress, } from "@mui/material";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import signupimg from "../../assets/images/auth/signup.png";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { SignupYupValidation } from "../../Service/validation/auth.validation";
import { useAppDispatch, useAppSeletor } from "../../Hooks/utils/redux";
// import type { signupForm } from "../../Typescript/interface/auth.interface";
import { signup } from "../../Hooks/Redux-Toolkit/Slice/auth.slice";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";


const Signup = () => {
    const navigate = useNavigate()
    const [showPassword, setShowPassword] = useState(false);
    const dispatch = useAppDispatch();
    const { loading, error } = useAppSeletor((state) => state.auth)
    console.log("loading & error", loading, error);



    const {
        control,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(SignupYupValidation),
        defaultValues: {
            firstname: "",
            lastname: "",
            email: "",
            password: "",
        },
    });

    // console.log("error", errors);


    const handleSignup = async (data: { firstname: string, lastname: string, email: string, password: string }) => {
        console.log("data", data);
        // try {
        //     const response = await dispatch(signup(data)).unwrap();
        //     console.log("response from signup page", response);
        //     toast.success(response.message)
        //     reset()
        //     navigate("/auth/login")
        // } catch (error: any) {
        //     console.log("error", error);
        //     toast.error(error.type)
        // }
        try {
            const response = await dispatch(signup(data)).unwrap();

            if (response?.status) {
                toast.success(response.message);
                reset();
                navigate("/auth/login");
            } else {
                toast.error(response.message || "Signup failed");
            }

        } catch (error: any) {
            console.log("signup error", error);
            toast.error(error?.message || "Something went wrong");
        }
    };

    return (
        <Box
            sx={{
                display: "flex",
                minHeight: "80vh",
                px: 8,
                py: 6,
                // gap: 6,
            }}
        >
            {/* LEFT SIDE */}
            <Box
                sx={{
                    flex: 1,
                    position: "relative",
                    // backgroundImage: `url(${signupimg})`,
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
                    Let’s Get
                    <br />
                    Started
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
                        Create Account
                    </Typography>

                    <Typography variant="body1" mb={3}>
                        Join Now and Experience a World of Opportunities!
                    </Typography>

                    <form onSubmit={handleSubmit(handleSignup)}>
                        {/* First + Last Name Row */}
                        <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
                            <Box sx={{ flex: 1 }}>
                                <Typography variant="h6" mb={0.5}>
                                    First name
                                </Typography>
                                <Controller
                                    name="firstname"
                                    control={control}
                                    render={({ field }) => (
                                        <TextField
                                            {...field}
                                            placeholder="Enter your first name"
                                            error={!!errors.firstname}
                                            helperText={errors.firstname?.message}
                                            fullWidth
                                            size="small"
                                        />
                                    )}
                                />
                            </Box>

                            <Box sx={{ flex: 1 }}>
                                <Typography variant="h6" mb={0.5}>
                                    Last name
                                </Typography>
                                <Controller
                                    name="lastname"
                                    control={control}
                                    render={({ field }) => (
                                        <TextField
                                            {...field}
                                            placeholder="Enter your last name"
                                            error={!!errors.lastname}
                                            helperText={errors.lastname?.message}
                                            fullWidth
                                            size="small"
                                        />
                                    )}
                                />
                            </Box>
                        </Box>

                        {/* Email */}
                        <Box mb={2}>
                            <Typography variant="h6" mb={0.5}>
                                Email
                            </Typography>
                            <Controller
                                name="email"
                                control={control}
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        placeholder="Enter your email"
                                        error={!!errors.email}
                                        helperText={errors.email?.message}
                                        fullWidth
                                        size="small"
                                    />
                                )}
                            />
                        </Box>

                        {/* Password */}
                        <Box mb={2}>
                            <Typography variant="h6" mb={0.5}>
                                Password
                            </Typography>
                            <Controller
                                name="password"
                                control={control}
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        type={showPassword ? "text" : "password"}
                                        placeholder="Create password"
                                        error={!!errors.password}
                                        helperText={errors.password?.message}
                                        fullWidth
                                        size="small"
                                        InputProps={{
                                            endAdornment: (
                                                <InputAdornment position="end">
                                                    <IconButton
                                                        onClick={() => setShowPassword(!showPassword)}
                                                        onMouseDown={(e) => e.preventDefault()}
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

                        {/* Checkbox + Forgot */}
                        <Box
                            mt={2}
                            sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                flexWrap: "wrap",
                            }}
                        >
                            <FormControlLabel
                                control={<Checkbox />}
                                label={
                                    <Typography variant="body1">
                                        I agree with Terms and Privacy Policy
                                    </Typography>
                                }
                            />

                            <Link href="#" underline="hover" fontSize={14}>
                                Forgot password?
                            </Link>
                        </Box>

                        {/* Create Account */}
                        <Button
                            variant="contained"
                            color="primary"
                            fullWidth
                            sx={{ mt: 2, py: 1.2 }}
                            disabled={loading}
                            type="submit"
                        >
                            {loading ? <CircularProgress size={20} sx={{ color: "primary.main" }} /> : "Create Account"}
                        </Button>

                        {error && (
                            <Typography color="error" mt={2} fontSize={14}>
                                {error}
                            </Typography>
                        )}

                    </form>


                    <Divider sx={{ my: 3, color: "text.secondary" }}>OR</Divider>

                    {/* Google Button */}
                    <Button
                        variant="outlined"
                        fullWidth
                        sx={{
                            py: 1.2,
                            borderColor: "#000",
                            color: "#000",
                        }}
                    >
                        Sign up with Google
                    </Button>

                    <Typography variant="body1" textAlign="center" mt={2}>
                        Already have an account?{" "}
                        {/* <Link href="#" underline="hover">
                            Log in
                        </Link> */}
                        <span style={{
                            color: "#E00702",
                            fontWeight: 600,
                            cursor: "pointer",
                            textDecoration: "underline",

                        }} onClick={() => navigate("/auth/login")}>Log in</span>
                    </Typography>
                </Paper>
            </Box>
        </Box>
    );
};

export default Signup;
