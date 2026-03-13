import { Box, CircularProgress, Container, Pagination, Stack, Typography } from "@mui/material"
import { useEffect, useMemo, useState } from "react";
import BlogCard from "./BlogCard";
import { useAppDispatch, useAppSeletor } from "../../Hooks/utils/redux";
import { fetchBlog } from "../../Hooks/Redux-Toolkit/Slice/blog.slice";
import bloghead from "../../assets/images/blog/img1.png"


const categories = [
    "All Blog",
    "Art & Design",
    "Education",
    "UI Design",
    "Graphic Design",
    "Photography",
    "Web Development",
];



const Blog = () => {
    const dispatch = useAppDispatch();
    const { items, loading, error } = useAppSeletor((state) => state.blog);

    const [page, setPage] = useState(1);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All Blog");


    useEffect(() => {
        dispatch(fetchBlog());
    }, [dispatch]);


    // Filter 
    const filteredBlog = useMemo(() => {
        return items.filter((course) => {
            const matchesSearch = course.title
                .toLowerCase()
                .includes(searchTerm.toLowerCase());

            const matchesCategory =
                selectedCategory === "All Blog" ||
                course.title === selectedCategory;

            return matchesSearch && matchesCategory;
        });
    }, [items, searchTerm, selectedCategory]);

    // Reset page when filter/search changes
    useEffect(() => {
        setPage(1);
    }, [searchTerm, selectedCategory]);


    const PER_PAGE = 4;
    const start = (page - 1) * PER_PAGE;
    const currentBlog = filteredBlog.slice(start, start + PER_PAGE);

    return (
        // <Box bgcolor="secondary.main" py={10}>
        //     <Container maxWidth="lg">

        //         {/* Top Toolbar */}
        //         <Stack
        //             direction="row"
        //             justifyContent="space-between"
        //             alignItems="center"
        //             flexWrap="wrap"
        //             gap={2}
        //         >
        //             <Typography variant="body1">
        //                 Showing {filteredBlog.length === 0 ? 0 : start + 1}-
        //                 {Math.min(start + currentBlog.length, filteredBlog.length)} of{" "}
        //                 {filteredBlog.length} results
        //             </Typography>

        //             <Box
        //                 component="input"
        //                 placeholder="Search for Courses..."
        //                 value={searchTerm}
        //                 onChange={(e) => setSearchTerm(e.target.value)}
        //                 style={{
        //                     padding: "8px 16px",
        //                     borderRadius: "20px",
        //                     border: "1px solid #ddd",
        //                     outline: "none",
        //                     width: "220px",
        //                 }}
        //             />
        //         </Stack>

        //         {/* Category Filters */}
        //         <Stack
        //             direction="row"
        //             spacing={2}
        //             mt={4}
        //             flexWrap="wrap"
        //             justifyContent="center"
        //         >
        //             {categories.map((cat) => (
        //                 <Box
        //                     key={cat}
        //                     onClick={() => setSelectedCategory(cat)}
        //                     sx={{
        //                         px: 3,
        //                         py: 1,
        //                         borderRadius: "20px",
        //                         backgroundColor:
        //                             selectedCategory === cat ? "primary.main" : "#fff",
        //                         color: selectedCategory === cat ? "#fff" : "#000",
        //                         cursor: "pointer",
        //                         border: "1px solid #ddd",
        //                         fontSize: 14,
        //                         transition: "0.3s",
        //                     }}
        //                 >
        //                     {cat}
        //                 </Box>
        //             ))}
        //         </Stack>

        //         {/* Loading / Error / Content  */}
        //         {loading ? (
        //             <Box
        //                 display="flex"
        //                 justifyContent="center"
        //                 alignItems="center"
        //                 minHeight="60vh"
        //             >
        //                 <CircularProgress size={40} sx={{ color: "primary.main" }} />
        //             </Box>
        //         ) : error ? (
        //             <Box
        //                 display="flex"
        //                 justifyContent="center"
        //                 alignItems="center"
        //                 minHeight="60vh"
        //             >
        //                 <Typography color="error">{error}</Typography>
        //             </Box>
        //         ) : (
        //             <>
        //                 {/* Course Grid */}
        //                 <Stack
        //                     direction="row"
        //                     flexWrap="wrap"
        //                     gap={3}
        //                     mt={6}
        //                     justifyContent="center"
        //                 >
        //                     {currentBlog.map((blog) => (
        //                         <Box
        //                             key={blog.$id}
        //                             sx={{
        //                                 width: {
        //                                     xs: "100%",
        //                                     sm: "calc(50% - 12px)",
        //                                     md: "calc(33.333% - 16px)",
        //                                 },
        //                             }}
        //                         >
        //                             <BlogCard
        //                                 image={
        //                                     blog.image ||
        //                                     "https://cdn-icons-png.flaticon.com/512/13434/13434972.png"
        //                                 }
        //                                 title={blog.title}
        //                                 createdAt={blog.$createdAt.slice(0,10)}
        //                                 description={blog.description}

        //                             />
        //                         </Box>
        //                     ))}
        //                 </Stack>

        //                 {/* Pagination */}
        //                 {filteredBlog.length > PER_PAGE && (
        //                     <Stack alignItems="center" mt={6}>
        //                         <Pagination
        //                             count={Math.ceil(filteredBlog.length / PER_PAGE)}
        //                             page={page}
        //                             onChange={(_, value) => setPage(value)}
        //                             color="primary"
        //                             shape="rounded"
        //                         />
        //                     </Stack>
        //                 )}
        //             </>
        //         )}
        //     </Container>
        // </Box>

        <Box bgcolor="secondary.main" py={10}>
            <Container maxWidth="lg">

                {/* Categories + Search */}
                <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    flexWrap="wrap"
                    mb={6}
                    gap={2}
                >
                    <Stack direction="row" spacing={1} flexWrap="wrap">
                        {categories.map((cat) => (
                            <Box
                                key={cat}
                                onClick={() => {
                                    setSelectedCategory(cat);
                                    setPage(1);
                                }}
                                sx={{
                                    px: 3,
                                    py: 1,
                                    borderRadius: "20px",
                                    backgroundColor:
                                        selectedCategory === cat
                                            ? "primary.main"
                                            : "#fff",
                                    color:
                                        selectedCategory === cat
                                            ? "#fff"
                                            : "#000",
                                    cursor: "pointer",
                                    border: "1px solid #ddd",
                                    fontSize: 14,
                                }}
                            >
                                {cat}
                            </Box>
                        ))}
                    </Stack>

                    <Box
                        component="input"
                        placeholder="Search for Blogs..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        style={{
                            padding: "8px 16px",
                            borderRadius: "20px",
                            border: "1px solid #ddd",
                            outline: "none",
                            width: "150px",
                        }}
                    />
                </Stack>

                {loading ? (
                    <Box display="flex" justifyContent="center" minHeight="50vh">
                        <CircularProgress sx={{ color: "primary.main" }} />
                    </Box>
                ) : error ? (
                    <Typography align="center" color="error">
                        {error}
                    </Typography>
                ) : (
                    <>
                        {/*Static Featured Blog */}
                        <Box
                            sx={{
                                position: "relative",
                                // borderRadius: "4 4 0 0",
                                borderTopLeftRadius: 10,
                                borderTopRightRadius: 10,
                                borr: 4,
                                overflow: "hidden",
                                mb: 6,
                            }}
                        >
                            <Box
                                component="img"
                                src={bloghead}
                                alt="Featured Blog"
                                sx={{
                                    width: "100%",
                                    height: 400,
                                    objectFit: "cover",
                                    filter: "brightness(0.6)",
                                }}
                            />

                            <Box
                                sx={{
                                    position: "absolute",
                                    bottom: 40,
                                    left: 40,
                                    color: "#fff",
                                }}
                            >
                                <Typography
                                    sx={{
                                        background: "#FFF3CD",
                                        color: "#000",
                                        px: 2,
                                        py: 0.5,
                                        borderRadius: 2,
                                        display: "inline-block",
                                        fontSize: 13,
                                        mb: 2,
                                    }}
                                >
                                    Art & Design
                                </Typography>

                                <Typography variant="h4" fontWeight={600}>
                                    The Importance of Intrinsic Motivation for Students
                                </Typography>

                                <Stack
                                    direction="row"
                                    spacing={2}
                                    mt={2}
                                    alignItems="center"
                                >
                                    <Box
                                        sx={{
                                            width: 30,
                                            height: 30,
                                            borderRadius: "50%",
                                            backgroundColor: "#fff",
                                        }}
                                    />
                                    <Typography fontSize={14}>
                                        Oliver Kriss • July 14, 2024
                                    </Typography>
                                </Stack>
                            </Box>
                        </Box>

                        {/* Blog Grid */}
                        <Stack
                            direction="row"
                            flexWrap="wrap"
                            gap={3}
                            justifyContent="center"
                        >
                            {currentBlog.map((blog) => (
                                <Box
                                    key={blog.$id}
                                    sx={{
                                        width: {
                                            xs: "100%",
                                            sm: "calc(50% - 12px)",
                                            md: "calc(33.333% - 16px)",
                                        },
                                    }}
                                >
                                    <BlogCard
                                        image={
                                            blog.image ||
                                            "https://cdn-icons-png.flaticon.com/512/13434/13434972.png"
                                        }
                                        title={blog.title}
                                        description={blog.description}
                                        createdAt={blog.$createdAt.slice(0, 10)}
                                    />
                                </Box>
                            ))}
                        </Stack>

                        {/* Pagination */}
                        {filteredBlog.length > PER_PAGE && (
                            <Stack alignItems="center" mt={6}>
                                <Pagination
                                    count={Math.ceil(filteredBlog.length / PER_PAGE)}
                                    page={page}
                                    onChange={(_, value) => setPage(value)}
                                    color="primary"
                                />
                            </Stack>
                        )}
                    </>
                )}
            </Container>
        </Box>
    )
}

export default Blog