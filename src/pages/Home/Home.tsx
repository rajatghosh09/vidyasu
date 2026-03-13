import {
  Box,
  Container,
  Typography,
  Button,
  Stack,
  Card,
  CardContent,
  Avatar,
  Divider,
} from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import StarIcon from "@mui/icons-material/Star";
import heroImage from "../../assets/images/home-img.png";
import heroSectionGirl from "../../assets/images/herosection-girl.png";
import avt1 from "../../assets/images/herosection/avt1.png";
import avt2 from "../../assets/images/herosection/avt2.png";
import avt3 from "../../assets/images/herosection/avt3.png";
import avt4 from "../../assets/images/herosection/avt4.png";
import avt5 from "../../assets/images/herosection/avt5.png";
import card1 from "../../assets/images/herosection/card1.png";
import card2 from "../../assets/images/herosection/card2.png";
import card3 from "../../assets/images/herosection/card3.png";
import card4 from "../../assets/images/herosection/card4.png";
import about1 from "../../assets/images/herosection/about1.png";
import about2 from "../../assets/images/herosection/about2.png";
import aboutcard1 from "../../assets/images/herosection/aboutcard1.png";
import aboutcard2 from "../../assets/images/herosection/aboutcard2.png";
import CourseCard from "../Allcourses/CourseCard";
import { useAppDispatch, useAppSeletor } from "../../Hooks/utils/redux";
import { useEffect } from "react";
import { fetchCourse } from "../../Hooks/Redux-Toolkit/Slice/courses.slice";
import { useState } from "react";
import CircularProgress from "@mui/material/CircularProgress";

const features = [
  {
    title: "Why study @ Vidyasu",
    image: card1,
  },
  {
    title: "Certification Guarantee",
    image: card2,
  },
  {
    title: "Graduate Admissions",
    image: card3,
  },
  {
    title: "Scholarships & fees",
    image: card4,
  },
];

const event = [
  {
    date: "08",
    month: "DEC, 2024",
    title: "Street Performance: Call for Artist",
    time: "9:00AM - 11:00AM",
  },
  {
    date: "12",
    month: "AUG, 2024",
    title: "The Middle East in the Twentieth Century",
    time: "11:00AM - 12:00AM",
  },
  {
    date: "03",
    month: "SEPT, 2024",
    title: "Global Education Fall Meeting for Everyone",
    time: "02:00PM - 04:00PM",
  },
  {
    date: "20",
    month: "JAN, 2024",
    title: "Painting Art Contest 2020",
    time: "08:00AM - 10:00AM",
  },
];

const Home = () => {
  const dispatch = useAppDispatch();
  const { items, loading, error } = useAppSeletor((state) => state.course);
  const [page, setPage] = useState(1);

  const coursesPerPage = 3;

  const totalPages = Math.ceil(items.length / coursesPerPage);

  const currentCourses = items.slice(
    (page - 1) * coursesPerPage,
    page * coursesPerPage,
  );

  useEffect(() => {
    dispatch(fetchCourse());
  }, [dispatch]);

  return (
    <Box sx={{ overflow: "hidden" }}>
      {/* ================= HERO ================= */}
      <Box
        sx={{
          position: "relative",
          minHeight: "100vh",
          backgroundImage: `url(${heroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        {/* Dark Gradient Overlay */}
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            // background:
            //   "linear-gradient(to right, rgba(0,0,0,0.85) 45%, rgba(0,0,0,0.3) 100%)",
          }}
        />

        <Container sx={{ position: "relative", zIndex: 2, pt: 20 }}>
          <Stack spacing={3} maxWidth="650px">
            {/* Avatar + Rating */}
            <Stack direction="row" spacing={2} alignItems="center">
              <Stack direction="row" spacing={-1}>
                <Avatar src={avt1} />
                <Avatar src={avt2} />
                <Avatar src={avt3} />
                <Avatar src={avt4} />
                <Avatar src={avt5} />
              </Stack>

              <Stack direction="row" spacing={0.5}>
                {[...Array(5)].map((_, i) => (
                  <StarIcon key={i} sx={{ color: "#FFD700", fontSize: 18 }} />
                ))}
              </Stack>

              <Typography variant="body2">
                1000+ Professionals Joined
              </Typography>
            </Stack>

            {/* Subtitle Script Style */}
            <Typography
              sx={{
                fontStyle: "italic",
                fontSize: 28,
                color: "#fff",
                fontFamily: "cursive",
                opacity: 0.9,
              }}
            >
              Your Day, in Perfect Rhythm
            </Typography>

            {/* Main Heading */}
            <Typography
              variant="h2"
              sx={{
                // fontSize: "95px",
                lineHeight: 1.05,
              }}
            >
              Skill Up Today,
              <br />
              Lead Tomorrow
            </Typography>

            <Button
              variant="contained"
              color="primary"
              endIcon={<ArrowForwardIcon />}
              sx={{
                width: "160px",
                mt: 2,
                borderRadius: "8px",
                height: 45,
              }}
            >
              Enroll Now
            </Button>
          </Stack>
        </Container>

        {/* Right Side Student Image */}
        <Box
          component="img"
          src={heroSectionGirl}
          alt="student"
          sx={{
            position: "absolute",
            right: 0,
            bottom: 0,
            height: "90%",
            zIndex: 0,
          }}
        />
      </Box>

      {/* ================= RED SECTION ================= */}
      <Box
        sx={{
          backgroundColor: "primary.main",
          pt: 18,
          pb: 10,
          position: "relative",
        }}
      >
        {/* Decorative Circle Left */}
        <Box
          sx={{
            position: "absolute",
            width: 500,
            height: 500,
            borderRadius: "50%",
            border: "1px solid rgba(255,255,255,0.2)",
            top: 50,
            left: -200,
          }}
        />

        <Container>
          {/* Floating Cards */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              gap: 4,
              marginTop: "-220px",
            }}
          >
            {features.map((item, index) => (
              <Box
                key={index}
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  // flex: {
                  //   xs: "1 1 100%",
                  //   sm: "1 1 50%",
                  //   md: "1 1 25%",
                  // },
                }}
              >
                <Card
                  sx={{
                    // width: 280,
                    borderRadius: 3,
                    p: 3,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    transition: "0.3s",
                    "&:hover": {
                      transform: "translateY(-8px)",
                      boxShadow: 6,
                    },
                  }}
                >
                  {/* ===== Image Section ===== */}
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      py: 4,
                      // borderBottom: "1px solid #eee",
                    }}
                  >
                    <Box
                      component="img"
                      src={item.image}
                      alt={item.title}
                      sx={{
                        width: 60,
                        height: 60,
                        objectFit: "contain",
                      }}
                    />
                  </Box>

                  {/* ===== Content Section ===== */}
                  <CardContent sx={{ textAlign: "center", py: 3 }}>
                    <Typography variant="h6" sx={{ mb: 3 }}>
                      {item.title}
                    </Typography>

                    <Box
                      sx={{
                        width: 45,
                        height: 45,
                        borderRadius: "50%",
                        border: "2px solid",
                        borderColor: "text.secondary",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        mx: "auto",
                      }}
                    >
                      <ArrowForwardIcon sx={{ color: "red" }} />
                    </Box>
                  </CardContent>
                </Card>

                {/* ===== Description Text Below Card ===== */}
                <Typography
                  variant="body2"
                  sx={{
                    textAlign: "center",
                    mt: 3,
                    px: 2,
                    lineHeight: 1.6,
                  }}
                >
                  We have students coming from different backgrounds, cultures,
                  & nationalities as well.
                </Typography>
              </Box>
            ))}
          </Box>

          <Typography variant="body2" align="center" sx={{ mt: 8 }}>
            Trusted by the worlds <b>Best University →</b>
          </Typography>
        </Container>
      </Box>

      {/* ================= ABOUT SECTION ================= */}
      <Box
        sx={{
          backgroundColor: "#f3f1ee",
          py: { xs: 8, md: 14 },
        }}
      >
        <Container>
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 6,
              pt: 15,
            }}
          >
            {/* ================= LEFT IMAGES ================= */}
            <Box
              sx={{
                position: "relative",
                flex: { xs: "1 1 100%", md: "1 1 48%" },
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                minHeight: 520,
              }}
            >
              {/* ===== Left Image (Background Image Block) ===== */}
              <Box
                component="img"
                src={about1}
                alt="about1"
                sx={{
                  width: 260,
                  height: 500,
                  objectFit: "cover",
                  // borderRadius: 2,
                  position: "relative",
                  zIndex: 1,
                  bottom: 40,
                }}
              />

              {/* ===== Green Accent Background Block ===== */}
              <Box
                sx={{
                  position: "absolute",
                  width: 260,
                  height: 500,
                  // backgroundColor: "#2BB673",
                  borderRadius: 2,
                  top: 30,
                  left: 80,
                  zIndex: 0,
                }}
              />

              {/* ===== Girl Image (Front) ===== */}
              <Box
                component="img"
                src={about2}
                alt="about2"
                sx={{
                  width: 260,
                  objectFit: "cover",
                  borderRadius: 2,
                  position: "absolute",
                  bottom: 0,
                  right: 0,
                  zIndex: 2,
                }}
              />

              {/* ===== Experience Badge ===== */}
              <Box
                sx={{
                  position: "absolute",
                  bottom: 90,
                  right: -30,
                  backgroundColor: "#fff",
                  px: 3,
                  py: 1.5,
                  borderRadius: 2,
                  boxShadow: 4,
                  zIndex: 3,
                }}
              >
                <Typography
                  sx={{
                    color: "primary.main",
                    fontWeight: 700,
                    fontSize: 28,
                    lineHeight: 1,
                  }}
                >
                  4{" "}
                  <Typography
                    component="span"
                    sx={{
                      fontSize: 14,
                      fontWeight: 400,
                      display: "block",
                    }}
                  >
                    Years Of Experience
                  </Typography>
                </Typography>
              </Box>
            </Box>
            {/* ================= RIGHT CONTENT ================= */}
            <Box
              sx={{
                flex: { xs: "1 1 100%", md: "1 1 45%" },
              }}
            >
              {/* Heading */}
              <Typography
                variant="h3"
                sx={{
                  fontSize: { xs: 28, md: 42 },
                  mb: 3,
                }}
              >
                A few words
                <br />
                about the{" "}
                <Box
                  component="span"
                  sx={{
                    color: "primary.main",
                    borderBottom: "3px solid",
                    borderColor: "primary.main",
                  }}
                >
                  University
                </Box>
              </Typography>

              {/* Description with red line */}
              <Box
                sx={{
                  borderLeft: "3px solid",
                  borderColor: "primary.main",
                  pl: 3,
                  mb: 4,
                }}
              >
                <Typography variant="body1">
                  Our community is being called to reimagine the future. As the
                  only university where a renowned design school comes together
                  with premier colleges, we are making learning more relevant
                  and transformational.
                </Typography>
              </Box>

              {/* Feature List */}
              <Stack spacing={3} mb={4}>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Box
                    sx={{
                      width: 50,
                      height: 50,
                      borderRadius: "50%",
                      border: "1px solid #ccc",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "primary.main",
                    }}
                  >
                    {/* <ArrowForwardIcon /> */}
                    <img src={aboutcard1} alt="about" />
                  </Box>
                  <Box>
                    <Typography variant="h6">Building Trust</Typography>
                    <Typography variant="body1">
                      We are committed to building trust
                    </Typography>
                  </Box>
                </Stack>

                <Stack direction="row" spacing={2} alignItems="center">
                  <Box
                    sx={{
                      width: 50,
                      height: 50,
                      borderRadius: "50%",
                      border: "1px solid #ccc",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "primary.main",
                    }}
                  >
                    {/* <ArrowForwardIcon /> */}
                    <img src={aboutcard2} alt="about" />
                  </Box>
                  <Box>
                    <Typography variant="h6">Trusted by Students</Typography>
                    <Typography variant="body1">
                      Most trusted & recommended by students
                    </Typography>
                  </Box>
                </Stack>
              </Stack>

              {/* Button */}
              <Button
                variant="contained"
                color="primary"
                sx={{
                  borderRadius: 2,
                  px: 4,
                  py: 1.2,
                }}
              >
                Enroll Now
                <ArrowForwardIcon sx={{ ml: 1 }} />
              </Button>
            </Box>
          </Box>
        </Container>

        {/* info */}
        <Stack alignItems="center" mt={10}>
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
      </Box>

      {/* academic programs */}
      {/* ================= ACADEMIC PROGRAMS ================= */}
      <Box py={12}>
        <Container maxWidth="lg">
          {/* ===== Heading ===== */}
          <Stack alignItems="center" spacing={1} mb={6}>
            <Typography
              variant="h3"
              sx={{
                fontSize: { xs: 28, md: 42 },
                fontWeight: 600,
              }}
            >
              <Box component="span" sx={{ color: "primary.main" }}>
                Academic
              </Box>{" "}
              Programs
            </Typography>

            <Typography variant="body1" color="text.secondary">
              Focusing on high education with the best quality.
            </Typography>
          </Stack>

          {/* ===== Content ===== */}
          {loading ? (
            <Box display="flex" justifyContent="center" py={10}>
              <CircularProgress sx={{ color: "primary.main" }} />
            </Box>
          ) : error ? (
            <Typography color="error" align="center">
              {error}
            </Typography>
          ) : (
            <>
              {/* ===== Course Cards ===== */}
              <Stack
                direction="row"
                flexWrap="wrap"
                gap={4}
                justifyContent="center"
              >
                {currentCourses.map((course) => (
                  <Box
                    key={course.$id}
                    sx={{
                      width: {
                        xs: "100%",
                        sm: "calc(50% - 16px)",
                        md: "calc(33.333% - 22px)",
                      },
                    }}
                  >
                    <CourseCard
                      image={
                        course.image ||
                        "https://cdn-icons-png.flaticon.com/512/13434/13434972.png"
                      }
                      title={course.title}
                      price={course.price}
                      category={course.coursename}
                    />
                    <Box sx={{ p: 2, pt: 2 }}>
                      <Button
                        fullWidth
                        variant="contained"
                        sx={{
                          backgroundColor: "#f3f1ee",
                          color: "text.secondary",
                          boxShadow: "none",
                          borderRadius: 2,
                          "&:hover": {
                            backgroundColor: "red",
                            boxShadow: "none",
                            color:"white"
                          },
                        }}
                      >
                        Apply Now
                      </Button>
                    </Box>
                  </Box>
                ))}
              </Stack>

              {/* ===== Pagination Dots ===== */}
              <Stack direction="row" justifyContent="center" spacing={1} mt={6}>
                {Array.from({ length: totalPages }).map((_, i) => (
                  <Box
                    key={i}
                    onClick={() => setPage(i + 1)}
                    sx={{
                      width: 10,
                      height: 10,
                      borderRadius: "50%",
                      cursor: "pointer",
                      bgcolor: page === i + 1 ? "primary.main" : "grey.400",
                      transition: "0.3s",
                    }}
                  />
                ))}
              </Stack>

              {/* ===== Bottom Explore Link ===== */}
              <Stack direction="row" justifyContent="center" spacing={1} mt={4}>
                <Typography variant="body2" color="text.secondary">
                  Explore the most appropriate program.
                </Typography>
                <Typography
                  sx={{
                    color: "primary.main",
                    cursor: "pointer",
                    fontWeight: 500,
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  View all Programs
                  <ArrowForwardIcon sx={{ ml: 0.5, fontSize: 18 }} />
                </Typography>
              </Stack>
            </>
          )}
        </Container>
      </Box>

      {/* ================= EVENTS SECTION ================= */}
      <Box
        sx={{
          backgroundColor: "#f3f1ee",
          py: { xs: 8, md: 12 },
        }}
      >
        <Container maxWidth="lg">
          {/* Header Row */}
          <Stack
            direction={{ xs: "column", md: "row" }}
            justifyContent="space-between"
            alignItems={{ xs: "flex-start", md: "center" }}
            spacing={3}
            mb={6}
          >
            <Typography
              variant="h3"
              sx={{
                fontSize: { xs: 32, md: 48 },
                fontWeight: 500,
              }}
            >
              Recent & <br />
              Upcoming{" "}
              <Box
                component="span"
                sx={{
                  color: "primary.main",
                  borderBottom: "3px solid",
                  borderColor: "primary.main",
                }}
              >
                Events
              </Box>
            </Typography>

            <Button
              variant="contained"
              color="primary"
              sx={{
                borderRadius: 2,
                px: 3,
                py: 1,
              }}
            >
              See more events
              <ArrowForwardIcon sx={{ ml: 1 }} />
            </Button>
          </Stack>

          {/* Event List */}
          <Stack spacing={4}>
            {event.map((event, index) => (
              <Box key={index}>
                <Stack
                  direction={{ xs: "column", md: "row" }}
                  justifyContent="space-between"
                  alignItems={{ xs: "flex-start", md: "center" }}
                  spacing={3}
                >
                  {/* Left Date */}
                  <Stack
                    direction="row"
                    spacing={4}
                    alignItems="center"
                    sx={{ minWidth: 120 }}
                  >
                    <Box>
                      <Typography
                        sx={{
                          fontSize: 36,
                          fontWeight: 600,
                          color:
                            index === 0 ? "text.secondary" : "primary.main",
                        }}
                      >
                        {event.date}
                      </Typography>
                      <Typography
                        variant="caption"
                        sx={{ letterSpacing: 1, color: "black" }}
                      >
                        {event.month}
                      </Typography>
                    </Box>

                    {/* Event Info */}
                    <Box sx={{ pl: 10 }}>
                      <Typography variant="h6">{event.title}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {event.time} · United States
                      </Typography>
                    </Box>
                  </Stack>

                  {/* Arrow */}
                  <ArrowForwardIcon
                    sx={{ cursor: "pointer", color: "text.secondary" }}
                  />
                </Stack>

                <Divider sx={{ mt: 3 }} />
              </Box>
            ))}
          </Stack>
        </Container>
      </Box>
    </Box>
  );
};

export default Home;
