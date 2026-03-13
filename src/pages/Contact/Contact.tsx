import { Box, Container, Stack, Typography, Paper, TextField, Button } from "@mui/material";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import CallOutlinedIcon from "@mui/icons-material/CallOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import ThumbUpOffAltIcon from '@mui/icons-material/ThumbUpOffAlt';
import ArrowRightAltIcon from '@mui/icons-material/ArrowRightAlt';
import { useForm } from "react-hook-form";
import { useAppDispatch, useAppSeletor } from "../../Hooks/utils/redux";
import { yupResolver } from "@hookform/resolvers/yup";
import { contactValidation } from "../../Service/validation/contact.validation";
import { submitContact } from "../../Hooks/Redux-Toolkit/Slice/contact.slice";



const Contact = () => {
    const dispatch = useAppDispatch();
    const { loading } = useAppSeletor((state) => state.contact);

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm({
        resolver: yupResolver(contactValidation),
        defaultValues: {
            name: "",
            email: "",
            message: "",
            subject: "",
        },
    });

    const onSubmit = (data: any) => {
        dispatch(submitContact(data));
        reset();
    };

    return (
        <Box bgcolor="secondary.main" pt={10}>
            <Container maxWidth="lg">
                <Stack spacing={6} alignItems="center" mb={15}>
                    {/* heading */}
                    <Typography variant="h6" textAlign="center">
                        Let us know how we can help
                    </Typography>

                    {/* let us know */}
                    <Stack
                        direction={{ xs: "column", md: "row" }}
                        spacing={4}
                        width="100%"
                        justifyContent="center"
                    >
                        {/* CARD 1 */}
                        <Paper sx={{ p: 4, width: 300 }}>
                            <Stack spacing={2}>
                                <Box
                                    sx={{
                                        width: 40,
                                        height: 40,
                                        borderRadius: 1.5,
                                        border: "1px solid #E0E0E0",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        color: "#000"
                                    }}
                                >
                                    <MailOutlineIcon fontSize="small" />
                                </Box>

                                <Typography variant="subtitle1">
                                    Feedbacks
                                </Typography>

                                <Typography variant="body1">
                                    Speak to our Friendly team.
                                </Typography>

                                <Typography variant="subtitle1">
                                    vidyasu@gmail.com
                                </Typography>
                            </Stack>
                        </Paper>

                        {/* CARD 2 */}
                        <Paper sx={{ p: 4, width: 300 }}>
                            <Stack spacing={2}>
                                <Box
                                    sx={{
                                        width: 40,
                                        height: 40,
                                        borderRadius: 1.5,
                                        border: "1px solid #E0E0E0",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        color: "#000"
                                    }}
                                >
                                    <CallOutlinedIcon fontSize="small" />
                                </Box>

                                <Typography variant="subtitle1">
                                    Call Us
                                </Typography>

                                <Typography variant="body1">
                                    Mon–Fri from 8am to 5pm
                                </Typography>

                                <Typography variant="subtitle1">
                                    +1 (555) 000-0000
                                </Typography>
                            </Stack>
                        </Paper>

                        {/* CARD 3 */}
                        <Paper sx={{ p: 4, width: 300 }}>
                            <Stack spacing={2}>
                                <Box
                                    sx={{
                                        width: 40,
                                        height: 40,
                                        borderRadius: 1.5,
                                        border: "1px solid #E0E0E0",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        color: "#000"
                                    }}
                                >
                                    <LocationOnOutlinedIcon fontSize="small" />
                                </Box>

                                <Typography variant="subtitle1">
                                    Visit Us
                                </Typography>

                                <Typography variant="body1">
                                    Visit our office HQ.
                                </Typography>

                                <Typography variant="subtitle1">
                                    77 Robinson Road #33-01
                                </Typography>
                            </Stack>
                        </Paper>
                    </Stack>

                    {/* get in touch */}
                    <Stack spacing={1.5} alignItems="center" mb={6}>
                        <Typography variant="h3">
                            Get in Touch
                        </Typography>

                        <Typography variant="body1">
                            We are here to answer any question you may have.
                        </Typography>
                    </Stack>

                    {/* form */}
                    <Stack
                        component="form"
                        spacing={4}
                        onSubmit={handleSubmit(onSubmit)}
                    >
                        <Typography variant="h6">
                            Send a message <ThumbUpOffAltIcon />
                        </Typography>

                        <Stack direction={{ xs: "column", md: "row" }} spacing={3}>
                            <TextField
                                label="Your Name"
                                fullWidth
                                {...register("name", { required: "Name is required" })}
                                error={!!errors.name}
                                helperText={errors.name?.message}
                            />

                            <TextField
                                label="Email"
                                fullWidth
                                {...register("email", {
                                    required: "Email is required",
                                    pattern: {
                                        value: /^\S+@\S+$/i,
                                        message: "Invalid email address",
                                    },
                                })}
                                error={!!errors.email}
                                helperText={errors.email?.message}
                            />
                        </Stack>

                        <TextField
                            label="Subject"
                            fullWidth
                            {...register("subject", { required: "Subject is required" })}
                            error={!!errors.subject}
                            helperText={errors.subject?.message}
                        />


                        <TextField
                            label="Your message"
                            multiline
                            rows={5}
                            fullWidth
                            {...register("message", { required: "Message is required" })}
                            error={!!errors.message}
                            helperText={errors.message?.message}
                        />

                        {/* <FormControlLabel
                            control={
                                <Checkbox
                                    // {...register("saveInfo")}
                                    sx={{
                                        color: "#A9A9A9",
                                    }}
                                />
                            }
                            label={
                                <Typography variant="body1" color="#000">
                                    Save my name, email, and website in this browser for the next time I comment.
                                </Typography>
                            }
                        /> */}

                        <Button
                            type="submit"
                            variant="contained"
                            color="primary"
                            sx={{
                                width: "fit-content",
                                px: 4,
                            }}
                            disabled={loading}
                        >
                            {loading ? "Submitting..." : "Send message"} <ArrowRightAltIcon />
                        </Button>
                    </Stack>
                </Stack>

            </Container>

            <Box
                sx={{
                    width: "100%",
                    height: 420,
                    overflow: "hidden",
                }}
            >
                <iframe
                    title="Kolkata Location"
                    src="https://www.google.com/maps?q=Kolkata&output=embed"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                />
            </Box>
        </Box>
    )
}

export default Contact