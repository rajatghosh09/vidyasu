import { Box, Button, Container, Stack, Typography } from "@mui/material"
import creativeImg from "../../../assets/images/about/about-10.png";
import ArrowRightAltIcon from '@mui/icons-material/ArrowRightAlt';



const CreativeInResearch = () => {
    return (
        <>
            {/* creative section */}
            <Box
                sx={{
                    position: "relative",
                    py: { xs: 6, md: 8 },
                    backgroundImage: `url(${creativeImg})`,
                    backgroundRepeat: "no-repeat",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                }}
            >

                {/* CONTENT */}
                <Container maxWidth="lg">
                    <Stack
                        direction={{ xs: "column", md: "row" }}
                        alignItems={{ xs: "flex-start", md: "center" }}
                        justifyContent="space-evenly"
                        spacing={4}
                    >
                        {/* TEXT */}
                        <Stack>
                            <Typography
                                variant="body2"
                                sx={{
                                    fontFamily: `"Crimson Pro", serif`,
                                    fontSize: 24,
                                    textTransform: "uppercase",
                                    letterSpacing: 1,
                                    color: "#F3F4F8",
                                    fontStyle: "italic",
                                }}
                            >
                                Courses for free, register now
                            </Typography>

                            <Typography
                                sx={{
                                    fontSize: { xs: 24, md: 40 },
                                    fontWeight: 600,
                                    color: "secondary.main",
                                    lineHeight: 1.2,
                                }}
                            >
                                Creative in Research and Teaching.
                            </Typography>
                        </Stack>

                        <Button
                            variant="contained"
                            sx={{
                                bgcolor: "secondary.main",
                                color: "primary.main",
                                px: 4,
                                py: 1,
                                "&:hover": {
                                    bgcolor: "secondary.main",
                                    opacity: 0.9,
                                },
                            }}
                        >
                            Apply now <ArrowRightAltIcon/>
                        </Button>
                    </Stack>
                </Container>
            </Box>
        </>
    )
}

export default CreativeInResearch