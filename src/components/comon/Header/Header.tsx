import { Box, Container, Stack, Typography } from "@mui/material";
import cover from "../../../assets/images/hero.png";
import girl from "../../../assets/images/girl.png";
import { FaHome } from "react-icons/fa";
import { useLocation } from "react-router-dom";


const Header = () => {
    const location = useLocation(); 
    const course = location.state?.courseData;
    console.log("Current Path:", location.pathname);
    console.log("Course Data from state:", course);

    const isCartPage = location.pathname === "/addtocart";

    return (
        <Box
            sx={{
                position: "relative",
                minHeight: 440,
                backgroundImage: `url(${cover})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                zIndex: 0,
                overflow: "hidden",
            }}
        >
            {location.pathname === "/about" ? (
                <Box
                    component="img"
                    src={girl}
                    alt="Student"
                    sx={{
                        position: "absolute",
                        right: { xs: "5%", md: "10%" },
                        bottom: 0,
                        height: { xs: 280, md: 380 },
                        zIndex: 5,
                    }}
                />
            ) : ""}


            <Container maxWidth="lg" sx={{ height: "100%", position: "relative" }}>
                <Stack
                    direction={{ xs: "column", md: "row" }}
                    display="flex"
                    alignItems="center"
                    justifyContent="space-between"
                    height="100%"
                    sx={{ py: 15 }}
                >
                    <Box sx={{ maxWidth: "100%", p: 3, zIndex: 2 }}>
                        <Typography variant="body2" sx={{ display: "flex", gap: 1 }}>
                            <FaHome /> | {location.pathname === "/catagories" ? "Catagories" : location.pathname === "/about" ? "About" : location.pathname === "/instructors" ? "Become an Instructors" : location.pathname === "/contact" ? "Contact" : location.pathname === "/blog" ? "Blog" : location.pathname === "/allcourses" ? "Courses | All Courses" : location.pathname === "/ourleadership" ? "Our Leadership" : (isCartPage && course) ? `Add to cart | ${course.coursename} Masterclass` : ""}
                        </Typography>

                        {/* 2. CATEGORY BADGE (Purple Box from your image) */}
                        {location.pathname === "/addtocart" && course && (
                            <Box sx={{
                                bgcolor: "#9c27b0", // Purple color
                                color: "white",
                                display: "inline-block",
                                px: 2, py: 0.5,
                                borderRadius: "8px",
                                mt: 5,
                                fontSize: "14px",
                                fontWeight: "500"
                            }}>
                                {course.coursename}
                            </Box>
                        )}
                        <Typography variant="h2" mt={1}>
                            {location.pathname === "/catagories" ? "Catagories" : location.pathname === "/about" ? "About" : location.pathname === "/instructors" ? "Become An Instructors" : location.pathname === "/contact" ? "Contact" : location.pathname === "/blog" ? "Blog & Stories" : location.pathname === "/allcourses" ? "All Courses" : location.pathname === "/ourleadership" ? "Our Leadership" :  ""}
                        </Typography>

                        <Typography variant="body2" sx={{ display: "flex", gap: 1, pt:2 }}>
                            {location.pathname === "/catagories" ? "Grow your skill with the most reliable online courses and certifications" : location.pathname === "/instructors" ? "Share your knowledge and inspire the next generation of learners." : location.pathname === "/contact" ? "Let’s connect and start the conversation." : location.pathname === "/blog" ? "Discover what’s new in technology, design, and innovation." : location.pathname === "/allcourses" ? "We have the largest collection of courses." : location.pathname === "/ourleadership" ? "Leaders who inspire, innovate, and make an impact." : (isCartPage && course)? `${course.title}`: ""}
                        </Typography>
                    </Box>
                </Stack>
            </Container>
        </Box>
    );
};

export default Header;
