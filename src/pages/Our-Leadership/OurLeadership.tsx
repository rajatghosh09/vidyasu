// import { useEffect, useMemo, useState } from "react";
// import { useAppDispatch, useAppSeletor } from "../../Hooks/utils/redux";
// import { fetchLeadership } from "../../Hooks/Redux-Toolkit/Slice/leadership.slice";


// const OurLeadership = () => {
//     const dispatch = useAppDispatch();
//     const { items, loading, error } = useAppSeletor((state) => state.leadership);

//     const [searchTerm, setSearchTerm] = useState("");

//     useEffect(() => {
//         dispatch(fetchLeadership());
//     }, [dispatch]);


//     // Filter
//     const filteredLeadership = useMemo(() => {
//         return items.filter((course) => {
//             const matchesSearch = course.name
//                 .toLowerCase()
//                 .includes(searchTerm.toLowerCase());

//             return matchesSearch;
//         });
//     }, [items, searchTerm]);



//     return (
//         <div>OurLeadership</div>
//     )
// }

// export default OurLeadership


import {
    Box,
    Button,
    CircularProgress,
    Container,
    MenuItem,
    Select,
    Stack,
    TextField,
    Typography,
} from "@mui/material";
import { useEffect, useMemo, useState } from "react";
import { useAppDispatch, useAppSeletor } from "../../Hooks/utils/redux";
import { fetchLeadership } from "../../Hooks/Redux-Toolkit/Slice/leadership.slice";

const departments = [
    "All Departments",
    "Graphic Design",
    "Business",
    "Lifestyle",
    "Digital Marketing",
    "Data Science",
    "Web Development",
    "UI/UX Mentor",
    "Accounting",
    "Art & Design",
    "Photography",
];

const OurLeadership = () => {
    const dispatch = useAppDispatch();
    const { items, loading, error } = useAppSeletor((state) => state.leadership);

    const [searchTerm, setSearchTerm] = useState("");
    const [selectedDept, setSelectedDept] = useState("All Departments");

    useEffect(() => {
        dispatch(fetchLeadership());
    }, [dispatch]);

    // Filter Logic
    const filteredLeadership = useMemo(() => {
        return items.filter((leader) => {
            const matchesSearch = leader.name
                .toLowerCase()
                .includes(searchTerm.toLowerCase());

            const matchesDept =
                selectedDept === "All Departments" ||
            leader.department === selectedDept;
            // leader.department?.toLowerCase() === selectedDept.toLowerCase();

            return matchesSearch && matchesDept;
        });
    }, [items, searchTerm, selectedDept]);

    return (
        <Box bgcolor="secondary.main" py={10}>
            <Container maxWidth="lg">

                {/* Search Section */}
                <Box
                    sx={{
                        backgroundColor: "#fff",
                        p: 3,
                        borderRadius: 3,
                        mb: 6,
                    }}
                >
                    <Stack
                        direction={{ xs: "column", md: "row" }}
                        spacing={2}
                    >
                        <TextField
                            fullWidth
                            placeholder="Search Leadership..."
                            value={searchTerm}
                            onChange={(e) =>
                                setSearchTerm(e.target.value)
                            }
                            size="small"
                        />

                        <Select
                            value={selectedDept}
                            onChange={(e) =>
                                setSelectedDept(e.target.value)
                            }
                            size="small"
                            
                            sx={{ minWidth: 400 }}
                        >
                            {departments.map((dept) => (
                                <MenuItem key={dept} value={dept}>
                                    {dept}
                                </MenuItem>
                            ))}
                        </Select>

                        <Button
                            variant="contained"
                            color="primary"
                            sx={{
                                px: 5,
                                borderRadius: 2,
                            }}
                        >
                            Search
                        </Button>
                    </Stack>
                </Box>

                {/* Loading */}
                {loading ? (
                    <Stack
                        alignItems="center"
                        justifyContent="center"
                        minHeight="50vh"
                    >
                        <CircularProgress color="primary" />
                    </Stack>
                ) : error ? (
                    <Typography align="center" color="error">
                        {error}
                    </Typography>
                ) : (
                    <>
                        {/* Leadership Grid */}
                        <Stack
                            direction="row"
                            flexWrap="wrap"
                            gap={3}
                        >
                            {filteredLeadership.map((leader) => (
                                <Box
                                    key={leader.$id}
                                    sx={{
                                        width: {
                                            xs: "100%",
                                            sm: "calc(50% - 12px)",
                                            md: "calc(25% - 18px)",
                                        },
                                    }}
                                >
                                    <Box>
                                        <Box
                                            component="img"
                                            src={leader.image}
                                            alt={leader.name}
                                            sx={{
                                                width: "100%",
                                                height: 260,
                                                objectFit: "cover",
                                                borderRadius: 3,
                                            }}
                                        />

                                        <Typography
                                            variant="body2"
                                            color="#525356"
                                            mt={2}
                                        >
                                            {leader.department}
                                        </Typography>

                                        <Typography
                                            variant="h6"
                                            fontWeight={600}
                                        >
                                            {leader.name}
                                        </Typography>
                                    </Box>
                                </Box>
                            ))}
                        </Stack>

                        {/* Not Found */}
                        {filteredLeadership.length === 0 && (
                            <Typography
                                align="center"
                                mt={5}
                                color="text.secondary"
                            >
                                No leadership members found.
                            </Typography>
                        )}
                    </>
                )}
            </Container>
        </Box>
    );
};

export default OurLeadership;