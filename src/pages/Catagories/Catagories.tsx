import { Box, Button, Container, Stack, Typography } from "@mui/material";
import certImg from "../../assets/images/catagories/catagories1.png";
import bestImg from "../../assets/images/catagories/catagories2.png";
import CategoryCard from "../../components/comon/Cardbase/CategoryCard";


const categories = [
    { title: "Development", courses: 15 },
    { title: "UI/UX Design", courses: 10 },
    { title: "Business", courses: 9 },
    { title: "Lifestyle", courses: 10 },
    { title: "Photography", courses: 17 },
    { title: "Music", courses: 20 },
    { title: "Web Development", courses: 20 },
    { title: "Data Science", courses: 15 },
    { title: "Accounting", courses: 22 },
    { title: "Digital Marketing", courses: 18 },
    { title: "Graphic Design", courses: 29 },
    { title: "Art & Design", courses: 26 },
];

const Catagories = () => {
    return (
        <Box bgcolor="secondary.main" py={10}>
            <Container maxWidth="lg">
                {/* CATEGORY GRID */}
                <Stack
                    direction="row"
                    flexWrap="wrap"
                    gap={3}
                    justifyContent="center"
                >
                    {categories.map((item) => (
                        <Box key={item.title} sx={{ width: 260}}>
                            <CategoryCard item={item}/>
                        </Box>
                    ))}
                </Stack>

                {/* CTA CARDS */}
                <Stack
                    direction={{ xs: "column", md: "row" }}
                    spacing={1}
                    mt={15}
                >
                    {/* CTA 1 */}
                    <Box
                        sx={{
                            flex: 1,
                            // bgcolor: "#e8f4ec",
                            borderRadius: 3,
                            pl: 2,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                        }}
                    >
                        {/* TEXT */}
                        <Stack spacing={2} sx={{
                            position: "absolute",
                            ml: 5,
                        }}>
                            <Box>
                                <Typography
                                    sx={{
                                        fontFamily: `"Outfit", sans-serif`,
                                        color: "#000",
                                        fontWeight: 400,
                                        fontSize: 20,
                                    }}>Earn a</Typography>
                                <Typography
                                    sx={{
                                        fontFamily: `"Outfit", sans-serif`,
                                        color: "#000",
                                        fontWeight: 700,
                                        fontSize: 30,
                                    }}
                                >
                                    Certificate
                                </Typography>
                            </Box>

                            <Button
                                variant="contained"
                                color="secondary"
                                sx={{ bgcolor: "#0C7D81" }}
                            >
                                View Programs
                            </Button>
                        </Stack>

                        {/* IMAGE */}
                        <Box
                            component="img"
                            src={certImg}
                            alt="Earn Certificate"
                            sx={{
                                width: 520,
                                objectFit: "contain",
                            }}
                        />
                    </Box>

                    {/* CTA 2 */}
                    <Box
                        sx={{
                            flex: 0,
                            borderRadius: 3,
                            pr: 2,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                        }}
                    >
                        {/* TEXT */}
                        <Stack spacing={2} sx={{
                            position: "absolute",
                            ml: 4,
                        }}>
                            <Box>
                                <Typography
                                    sx={{
                                        fontFamily: `"Outfit", sans-serif`,
                                        color: "#000",
                                        fontWeight: 400,
                                        fontSize: 20,
                                    }}>Best </Typography>
                                <Typography
                                    sx={{
                                        fontFamily: `"Outfit", sans-serif`,
                                        color: "#000",
                                        fontWeight: 700,
                                        fontSize: 30,
                                    }}
                                >
                                    Rated Courses
                                </Typography>
                            </Box>

                            <Button
                                variant="contained"
                                color="secondary"
                                sx={{ bgcolor: "#FD8B6C" }}
                            >
                                View Programs
                            </Button>
                        </Stack>

                        {/* IMAGE */}
                        <Box
                            component="img"
                            src={bestImg}
                            alt="Earn Certificate"
                            sx={{
                                width: 520,
                                objectFit: "contain",
                            }}
                        />
                    </Box>
                </Stack>

            </Container>
        </Box>
    );
};

export default Catagories;
