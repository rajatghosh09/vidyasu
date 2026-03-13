import { Box, Container, Stack, Typography, Button, IconButton, Divider, } from "@mui/material";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import ArrowRightAltIcon from '@mui/icons-material/ArrowRightAlt';


import img1 from "../../assets/images/about/about-1.png";
import img2 from "../../assets/images/about/about-2.png";
import img3 from "../../assets/images/about/about-3.png";
import img4 from "../../assets/images/about/about-4.png";
import timelineImg from "../../assets/images/about/about-5.png";
import missionAndValues from "../../assets/images/about/about-6.png";
import creativityImg from "../../assets/images/about/about-7.png";
import scholarshipImg from "../../assets/images/about/about-8.png";
import communityImg from "../../assets/images/about/about-9.png";
import instructor from "../../assets/images/about/img.png";
import instructor2 from "../../assets/images/about/img2.png";
import instructor3 from "../../assets/images/about/img3.png";
import instructor4 from "../../assets/images/about/img4.png";
import campusImg from "../../assets/images/about/campuses.png";





const AboutUs = () => {
    return (
        <Box bgcolor="secondary.main" py={10}>
            <Container maxWidth="lg">
                <Stack spacing={8}>
                    {/* heading */}
                    <Stack spacing={4} maxWidth={1220}>
                        <Typography variant="h3">
                            Our goal is to develop and meet the needs of each child so that
                            he or she becomes a well-rounded tomorrow individual.
                        </Typography>

                        <Stack direction="row" spacing={2} alignItems="center">
                            <Button
                                variant="contained"
                                color="primary"
                                sx={{ px: 3 }}
                            >
                                Why choose Vidyasu
                            </Button>

                            <Stack direction="row" spacing={1} alignItems="center">
                                <IconButton
                                    sx={{
                                        bgcolor: "#E8C4C2",
                                        color: "#B1040E",
                                        width: 36,
                                        height: 36,
                                        "&:hover": {
                                            bgcolor: "#B1040E",
                                            color: "#E8C4C2"
                                        },
                                    }}
                                >
                                    <PlayArrowIcon fontSize="small" />
                                </IconButton>

                                <Typography variant="body1">
                                    Play Video
                                </Typography>
                            </Stack>
                        </Stack>
                    </Stack>

                    {/* {images} */}
                    <Stack
                        direction="row"
                        spacing={3}
                        justifyContent="center"
                        alignItems="flex-end"
                        flexWrap="wrap"
                    >
                        <Box
                            component="img"
                            src={img1}
                            sx={{
                                width: 220,
                                height: 260,
                                objectFit: "cover",
                                borderRadius: 3,
                                boxShadow: "0 10px 30px rgba(0,0,0,0.12)",
                            }}
                        />

                        <Box
                            component="img"
                            src={img2}
                            sx={{
                                width: 220,
                                height: 340,
                                objectFit: "cover",
                                borderRadius: 3,
                                boxShadow: "0 10px 30px rgba(0,0,0,0.12)",
                            }}
                        />

                        <Box
                            component="img"
                            src={img3}
                            sx={{
                                width: 220,
                                height: 260,
                                objectFit: "cover",
                                borderRadius: 3,
                                boxShadow: "0 10px 30px rgba(0,0,0,0.12)",
                            }}
                        />

                        <Box
                            component="img"
                            src={img4}
                            sx={{
                                width: 220,
                                height: 240,
                                objectFit: "cover",
                                borderRadius: 3,
                                boxShadow: "0 10px 30px rgba(0,0,0,0.12)",
                            }}
                        />
                    </Stack>

                    {/* info */}
                    <Stack alignItems="center">
                        <Box
                            sx={{
                                bgcolor: "primary.main",
                                borderRadius: 3,
                                py: 4,
                                px: { xs: 2, md: 6 },
                                width: "100%",
                                maxWidth: 1000,
                            }}
                        >
                            <Stack
                                direction={{ xs: "column", md: "row" }}
                                justifyContent="space-between"
                                alignItems="center"
                                spacing={4}
                            >
                                {/* Item 1 */}
                                <Stack alignItems="center" spacing={0.5}>
                                    <Typography
                                        sx={{
                                            fontFamily: `"Crimson Pro", serif`,
                                            fontSize: 48,
                                            color: "#fff",
                                            lineHeight: 1,
                                        }}
                                    >
                                        2k
                                    </Typography>
                                    <Typography variant="body2" sx={{ color: "#fff" }}>
                                        Students
                                    </Typography>
                                </Stack>

                                <Divider
                                    orientation="vertical"
                                    flexItem
                                    sx={{
                                        borderColor: "rgba(255,255,255,0.3)",
                                        display: { xs: "none", md: "block" },
                                    }}
                                />

                                {/* Item 2 */}
                                <Stack alignItems="center" spacing={0.5}>
                                    <Typography
                                        sx={{
                                            fontFamily: `"Crimson Pro", serif`,
                                            fontSize: 48,
                                            color: "#fff",
                                            lineHeight: 1,
                                        }}
                                    >
                                        30
                                    </Typography>
                                    <Typography variant="body2" sx={{ color: "#fff" }}>
                                        Professors
                                    </Typography>
                                </Stack>

                                <Divider
                                    orientation="vertical"
                                    flexItem
                                    sx={{
                                        borderColor: "rgba(255,255,255,0.3)",
                                        display: { xs: "none", md: "block" },
                                    }}
                                />

                                {/* Item 3 */}
                                <Stack alignItems="center" spacing={0.5}>
                                    <Typography
                                        sx={{
                                            fontFamily: `"Crimson Pro", serif`,
                                            fontSize: 48,
                                            color: "#fff",
                                            lineHeight: 1,
                                        }}
                                    >
                                        6k
                                    </Typography>
                                    <Typography variant="body2" sx={{ color: "#fff" }}>
                                        Programs
                                    </Typography>
                                </Stack>

                                <Divider
                                    orientation="vertical"
                                    flexItem
                                    sx={{
                                        borderColor: "rgba(255,255,255,0.3)",
                                        display: { xs: "none", md: "block" },
                                    }}
                                />

                                {/* Item 4 */}
                                <Stack alignItems="center" spacing={0.5}>
                                    <Typography
                                        sx={{
                                            fontFamily: `"Crimson Pro", serif`,
                                            fontSize: 48,
                                            color: "#fff",
                                            lineHeight: 1,
                                        }}
                                    >
                                        2k
                                    </Typography>
                                    <Typography variant="body2" sx={{ color: "#fff" }}>
                                        Research
                                    </Typography>
                                </Stack>
                            </Stack>
                        </Box>

                    </Stack>


                </Stack>
            </Container>

            {/* timeline section */}
            <Box bgcolor="primary.main" py={10} mt={10}>
                <Container maxWidth="lg">
                    <Stack spacing={8} alignItems="center">
                        {/* YEARS */}
                        <Stack
                            direction={{ xs: "column", md: "row" }}
                            spacing={{ xs: 4, md: 10 }}
                            alignItems="center"
                            position="relative"
                            width="100%"
                            maxWidth={900}
                            justifyContent="center"
                        >
                            {/* lines */}
                            <Divider
                                sx={{
                                    position: "absolute",
                                    top: "10%",
                                    left: "50%",
                                    transform: "translateX(-50%)",
                                    width: 700,
                                    borderColor: "rgba(255,255,255,0.4)",
                                    display: { xs: "none", md: "block" },
                                }}
                            />
                            <Divider
                                sx={{
                                    position: "absolute",
                                    top: "90%",
                                    left: "50%",
                                    transform: "translateX(-50%)",
                                    width: 700,
                                    borderColor: "rgba(255,255,255,0.4)",
                                    display: { xs: "none", md: "block" },
                                }}
                            />
                            <Typography
                                sx={{
                                    fontSize: 100,
                                    fontWeight: 300,
                                    color: "#fff",
                                }}
                            >
                                2023
                            </Typography>

                            <Typography
                                sx={{
                                    fontSize: 100,
                                    fontWeight: 300,
                                    color: "#fff",
                                }}
                            >
                                1996
                            </Typography>

                            <Typography
                                sx={{
                                    fontSize: 100,
                                    fontWeight: 300,
                                    color: "#fff",
                                }}
                            >
                                2005
                            </Typography>


                        </Stack>

                        <Stack
                            direction={{ xs: "column", md: "row" }}
                            spacing={6}
                            alignItems="center"
                        >
                            {/* image */}
                            <Box
                                component="img"
                                src={timelineImg}
                                sx={{
                                    width: 280,
                                    height: 220,
                                    objectFit: "cover",
                                    borderRadius: 3,
                                }}
                            />

                            <Stack spacing={1} maxWidth={420}>
                                <Typography variant="body2" maxWidth={300}
                                    sx={{
                                        fontSize: 30,
                                        fontWeight: 600,
                                    }}
                                >
                                    15 New Courses Added
                                </Typography>

                                <Typography variant="body2"
                                    sx={{
                                        lineHeight: 1.7,
                                    }}
                                >
                                    Lorem ipsum dolor sit amet consectetur. Semper tellus malesuada
                                    aliquet suspendisse quis aenean. Cursus sodales sit amet eu
                                    dapibus felis. Cursus maecenas cras commodo egestas bibendum
                                    convallis id tristique.
                                </Typography>
                            </Stack>
                        </Stack>
                    </Stack>
                </Container>
            </Box>

            {/* misson and values */}
            <Box bgcolor="background.paper" pt={10}>
                <Container maxWidth="lg">
                    <Stack
                        direction={{ xs: "column", md: "row" }}
                        spacing={8}
                        alignItems="flex-start"
                    >
                        {/* LEFT CONTENT */}
                        <Box
                            component="img"
                            src={missionAndValues}
                            sx={{
                                width: 260,
                                display: { xs: "none", md: "block" },
                            }}
                        />

                        {/* right content */}
                        <Stack spacing={6} flex={1}>
                            {/* header */}
                            <Stack spacing={2} maxWidth={620}>
                                <Typography variant="h3">
                                    Mission and values
                                </Typography>

                                <Typography variant="subtitle1">
                                    We prepare you to launch your career by providing a supportive,
                                    creative, and professional. Our mission is to prepare students
                                    to understand, contribute to, and succeed in a rapidly changing
                                    society.
                                </Typography>
                            </Stack>

                            {/* card 1 */}
                            <Box bgcolor="background.default" borderRadius={2} maxWidth={700}>
                                <Stack
                                    direction={{ xs: "column", sm: "row" }}
                                    spacing={3}
                                    alignItems="center"
                                    justifyContent="space-between"
                                >
                                    <Stack spacing={1} maxWidth={400} p={3}>
                                        <Typography variant="h6">
                                            Creativity
                                        </Typography>

                                        <Typography variant="subtitle1">
                                            Encouraging behaviours which encompass notions of originality,
                                            and problem-solving in all that we do.
                                        </Typography>

                                        <Button
                                            variant="contained"
                                            color="primary"
                                            sx={{ width: "fit-content", mt: 1 }}
                                        >
                                            Learn More <ArrowRightAltIcon/> 
                                        </Button>
                                    </Stack>

                                    <Box
                                        component="img"
                                        src={creativityImg}
                                        sx={{
                                            width: 240,
                                            height: 240,
                                            // borderRadius: "50%",
                                            objectFit: "cover",
                                        }}
                                    />
                                </Stack>
                            </Box>

                            {/* CARD 2 */}
                            <Box bgcolor="background.default" borderRadius={2} maxWidth={700}>
                                <Stack
                                    direction={{ xs: "column", sm: "row" }}
                                    spacing={3}
                                    alignItems="center"
                                    justifyContent="space-between"
                                >
                                    <Stack spacing={1} maxWidth={400} p={3}>
                                        <Typography variant="h6">
                                            Scholarship
                                        </Typography>

                                        <Typography variant="subtitle1">
                                            Encouraging behaviours which encompass notions of originality,
                                            and problem-solving in all that we do.
                                        </Typography>

                                        <Button
                                            variant="contained"
                                            color="primary"
                                            sx={{ width: "fit-content", mt: 1 }}
                                        >
                                            Learn More <ArrowRightAltIcon/> 
                                        </Button>
                                    </Stack>

                                    <Box
                                        component="img"
                                        src={scholarshipImg}
                                        sx={{
                                            width: 240,
                                            height: 240,
                                            // borderRadius: "50%",
                                            objectFit: "cover",
                                        }}
                                    />
                                </Stack>
                            </Box>

                            {/* CARD 3 */}
                            <Box bgcolor="background.default" borderRadius={2} maxWidth={700}>
                                <Stack
                                    direction={{ xs: "column", sm: "row" }}
                                    spacing={3}
                                    alignItems="center"
                                    justifyContent="space-between"
                                >
                                    <Stack spacing={1} maxWidth={400} p={3}>
                                        <Typography variant="h6">
                                            Community
                                        </Typography>

                                        <Typography variant="subtitle1">
                                            Encouraging behaviours which encompass notions of originality,
                                            and problem-solving in all that we do.
                                        </Typography>

                                        <Button
                                            variant="contained"
                                            color="primary"
                                            sx={{ width: "fit-content", mt: 1 }}
                                        >
                                            Learn More <ArrowRightAltIcon/>
                                        </Button>
                                    </Stack>

                                    <Box
                                        component="img"
                                        src={communityImg}
                                        sx={{
                                            width: 240,
                                            height: 240,
                                            // borderRadius: "50%",
                                            objectFit: "cover",
                                        }}
                                    />
                                </Stack>
                            </Box>
                        </Stack>
                    </Stack>

                    {/* instructor */}
                    <Box pt={10}>
                        <Container maxWidth="lg">
                            <Stack spacing={6}>
                                <Stack
                                    direction="row"
                                    spacing={4}
                                    justifyContent="space-between"
                                    alignItems="center"
                                    flexWrap="nowrap"
                                >
                                    {/* CARD 1 */}
                                    <Box
                                        sx={{
                                            width: 260,
                                            height: 360,
                                            borderRadius: 3,
                                            overflow: "hidden",
                                            cursor: "pointer",
                                            transition: "all 0.25s ease",
                                            flexShrink: 0, 

                                            "&:hover": {
                                                transform: "translateY(-6px)",
                                                boxShadow: "0 12px 24px rgba(0,0,0,0.15)",
                                            },
                                        }}
                                    >
                                        <Box
                                            component="img"
                                            src={instructor}
                                            alt="Arjun Patel"
                                            sx={{ width: "100%", height: "100%", objectFit: "cover" }}
                                        />
                                    </Box>

                                    {/* CARD 2 */}
                                    <Box
                                        sx={{
                                            width: 260,
                                            height: 360,
                                            borderRadius: 3,
                                            overflow: "hidden",
                                            cursor: "pointer",
                                            transition: "all 0.25s ease",
                                            flexShrink: 0,

                                            "&:hover": {
                                                transform: "translateY(-6px)",
                                                boxShadow: "0 12px 24px rgba(0,0,0,0.15)",
                                            },
                                        }}
                                    >
                                        <Box
                                            component="img"
                                            src={instructor2}
                                            alt="Priya Nair"
                                            sx={{ width: "100%", height: "100%", objectFit: "cover" }}
                                        />
                                    </Box>

                                    {/* CARD 3 */}
                                    <Box
                                        sx={{
                                            width: 260,
                                            height: 360,
                                            borderRadius: 3,
                                            overflow: "hidden",
                                            cursor: "pointer",
                                            transition: "all 0.25s ease",
                                            flexShrink: 0,

                                            "&:hover": {
                                                transform: "translateY(-6px)",
                                                boxShadow: "0 12px 24px rgba(0,0,0,0.15)",
                                            },
                                        }}
                                    >
                                        <Box
                                            component="img"
                                            src={instructor3}
                                            alt="Rahul Mehta"
                                            sx={{ width: "100%", height: "100%", objectFit: "cover" }}
                                        />
                                    </Box>

                                    {/* CARD 4 */}
                                    <Box
                                        sx={{
                                            width: 260,
                                            height: 360,
                                            borderRadius: 3,
                                            overflow: "hidden",
                                            cursor: "pointer",
                                            transition: "all 0.25s ease",
                                            flexShrink: 0,

                                            "&:hover": {
                                                transform: "translateY(-6px)",
                                                boxShadow: "0 12px 24px rgba(0,0,0,0.15)",
                                            },
                                        }}
                                    >
                                        <Box
                                            component="img"
                                            src={instructor4}
                                            alt="Sneha Kapoor"
                                            sx={{ width: "100%", height: "100%", objectFit: "cover" }}
                                        />
                                    </Box>
                                </Stack>
                            </Stack>
                        </Container>
                    </Box>

                    {/* campuses location */}
                    <Stack
                        pt={10}
                        direction={{ xs: "column", md: "row" }}
                        spacing={8}
                        alignItems="flex-start"
                        justifyContent="space-between"
                    >

                        <Stack spacing={2} maxWidth={420}>
                            <Typography variant="h3">
                                Campuses
                            </Typography>

                            <Typography variant="subtitle1">
                                Find a training center near you and start your journey.
                            </Typography>
                        </Stack>

                        {/* RIGHT IMAGE CARD */}
                        <Box
                            sx={{
                                position: "relative",
                                width: { xs: "100%", md: 520 },
                                borderRadius: 3,
                                overflow: "hidden",
                            }}
                        >
                            <Box
                                component="img"
                                src={campusImg}
                                alt="Campus"
                                sx={{
                                    width: "100%",
                                    // height: 340,
                                    objectFit: "cover",
                                }}
                            />

                            <Box
                                sx={{
                                    position: "absolute",
                                    left: 16,
                                    right: 16,
                                    bottom: 16,
                                    bgcolor: "secondary.main",
                                    borderRadius: 2,
                                    p: 2,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "space-between",
                                    gap: 2,
                                }}
                            >
                                <Stack direction="row" spacing={1.5} alignItems="flex-start">
                                    <LocationOnIcon
                                        sx={{
                                            color: "primary.main",
                                            mt: 0.3,
                                        }}
                                    />

                                    <Typography
                                        variant="body1"
                                        sx={{ fontSize: 12 }}
                                    >
                                        Eco Intelligent Park, Unit No-7E, 7th Floor, Block-EM,
                                        Plot-3, Salt Lake Sector-5, Kolkata 700091, India
                                    </Typography>
                                </Stack>

                                <Button
                                    variant="outlined"
                                    color="primary"

                                    sx={{
                                        paddingLeft: 3,
                                        paddingRight: 3,
                                        whiteSpace: "nowrap",
                                    }}
                                >
                                    Find out More
                                </Button>
                            </Box>
                        </Box>
                    </Stack>
                </Container>



            </Box>
        </Box>
    );
};

export default AboutUs;
