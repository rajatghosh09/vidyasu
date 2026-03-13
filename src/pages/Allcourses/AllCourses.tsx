import { Box, Container, Stack, Typography, Pagination, CircularProgress, } from "@mui/material";
import { useEffect, useState, useMemo } from "react";
import { useAppDispatch, useAppSeletor } from "../../Hooks/utils/redux";
import { fetchCourse } from "../../Hooks/Redux-Toolkit/Slice/courses.slice";
import CourseCard from "./CourseCard";
import { useNavigate } from "react-router-dom";

const categories = [
  "All Courses",
  "Art & Design",
  "Development",
  "UI/UX Design",
  "Graphic Design",
  "Photography",
  "Web Development",
];

const AllCourses = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { items, loading, error } = useAppSeletor((state) => state.course);

  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Courses");

  useEffect(() => {
    dispatch(fetchCourse());
  }, [dispatch]);

  // Filter 
  const filteredCourses = useMemo(() => {
    return items.filter((course) => {
      const matchesSearch = course.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      const matchesCategory =
        selectedCategory === "All Courses" ||
        course.coursename === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [items, searchTerm, selectedCategory]);

  // Reset page when filter/search changes
  useEffect(() => {
    setPage(1);
  }, [searchTerm, selectedCategory]);

  const PER_PAGE = 6;
  const start = (page - 1) * PER_PAGE;
  const currentCourses = filteredCourses.slice(start, start + PER_PAGE);


  const handleClick = (course: any) => {
    navigate("/addtocart", { state: { courseData: course } });
  };


  return (
    <Box bgcolor="secondary.main" py={10}>
      <Container maxWidth="lg">

        {/* Top Toolbar */}
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          flexWrap="wrap"
          gap={2}
        >
          <Typography variant="body1">
            Showing {filteredCourses.length === 0 ? 0 : start + 1}-
            {Math.min(start + currentCourses.length, filteredCourses.length)} of{" "}
            {filteredCourses.length} results
          </Typography>

          <Box
            component="input"
            placeholder="Search for Courses..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              padding: "8px 16px",
              borderRadius: "20px",
              border: "1px solid #ddd",
              outline: "none",
              width: "220px",
            }}
          />
        </Stack>

        {/* Category Filters */}
        <Stack
          direction="row"
          spacing={2}
          mt={4}
          flexWrap="wrap"
          justifyContent="center"
        >
          {categories.map((cat) => (
            <Box
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              sx={{
                px: 3,
                py: 1,
                borderRadius: "20px",
                backgroundColor:
                  selectedCategory === cat ? "primary.main" : "#fff",
                color: selectedCategory === cat ? "#fff" : "#000",
                cursor: "pointer",
                border: "1px solid #ddd",
                fontSize: 14,
                transition: "0.3s",
              }}
            >
              {cat}
            </Box>
          ))}
        </Stack>

        {/* Loading / Error / Content  */}
        {loading ? (
          <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            minHeight="60vh"
          >
            <CircularProgress size={40} sx={{ color: "primary.main" }} />
          </Box>
        ) : error ? (
          <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            minHeight="60vh"
          >
            <Typography color="error">{error}</Typography>
          </Box>
        ) : (
          <>
            {/* Course Grid */}
            <Stack
              direction="row"
              flexWrap="wrap"
              gap={3}
              mt={6}
              justifyContent="center"
            >
              {currentCourses.map((course) => (
                <Box
                  key={course.$id}
                  sx={{
                    width: {
                      xs: "100%",
                      sm: "calc(50% - 12px)",
                      md: "calc(33.333% - 16px)",
                    },
                  }}
                  onClick={() => handleClick(course)}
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
                </Box>
              ))}
            </Stack>

            {/* Pagination */}
            {filteredCourses.length > PER_PAGE && (
              <Stack alignItems="center" mt={6}>
                <Pagination
                  count={Math.ceil(filteredCourses.length / PER_PAGE)}
                  page={page}
                  onChange={(_, value) => setPage(value)}
                  color="primary"
                // shape="rounded"
                />
              </Stack>
            )}
          </>
        )}
      </Container>
    </Box>
  );
};

export default AllCourses;