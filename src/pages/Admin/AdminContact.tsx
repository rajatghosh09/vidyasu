import { useEffect, useState } from "react";
import { Box, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TablePagination, Typography, CircularProgress, Stack, } from "@mui/material";
import { useAppDispatch, useAppSeletor } from "../../Hooks/utils/redux";
import { fetchContact } from "../../Hooks/Redux-Toolkit/Slice/contact.slice";

const Contact = () => {
    const dispatch = useAppDispatch();
    const { items, loading, error } = useAppSeletor((state) => state.contact);

    const [page, setPage] = useState(0);
    const rowsPerPage = 3;

    useEffect(() => {
        dispatch(fetchContact());
    }, [dispatch]);

    const handleChangePage = (
        _: unknown,
        newPage: number
    ) => {
        setPage(newPage);
    };

    const paginatedItems = items.slice(
        page * rowsPerPage,
        page * rowsPerPage + rowsPerPage
    );

    return (
        <Box sx={{ p: 4 }}>
            <Typography
                variant="h4"
                mb={3}
                sx={{ fontWeight: 600, color: "text.secondary" }}
            >
                Contact Messages
            </Typography>

            <Paper
                sx={{
                    width: "100%",
                    overflow: "hidden",
                    borderRadius: 3,
                    boxShadow: 3,
                }}
            >
                {loading ? (
                    <Stack alignItems="center" py={5}>
                        <CircularProgress color="primary" />
                    </Stack>
                ) : error ? (
                    <Typography color="error" p={3}>
                        {error}
                    </Typography>
                ) : (
                    <>
                        <TableContainer>
                            <Table>
                                <TableHead>
                                    <TableRow
                                        sx={{
                                            backgroundColor: "primary.main",
                                        }}
                                    >
                                        <TableCell sx={{ color: "#fff", fontWeight: 600 }}>
                                            Name
                                        </TableCell>
                                        <TableCell sx={{ color: "#fff", fontWeight: 600 }}>
                                            Email
                                        </TableCell>
                                        <TableCell sx={{ color: "#fff", fontWeight: 600 }}>
                                            Message
                                        </TableCell>
                                    </TableRow>
                                </TableHead>

                                <TableBody>
                                    {paginatedItems.length > 0 ? (
                                        paginatedItems.map((contact: any) => (
                                            <TableRow
                                                key={contact.$id}
                                                hover
                                            >
                                                <TableCell sx={{ color: "text.secondary" }}>{contact.name}</TableCell>
                                                <TableCell sx={{ color: "text.secondary" }}>{contact.email}</TableCell>
                                                <TableCell sx={{ color: "text.secondary" }}>
                                                    {contact.message}
                                                </TableCell>
                                            </TableRow>
                                        ))
                                    ) : (
                                        <TableRow>
                                            <TableCell colSpan={3} align="center">
                                                No contacts found
                                            </TableCell>
                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>
                        </TableContainer>

                        <TablePagination
                            component="div"
                            count={items.length}
                            page={page}
                            onPageChange={handleChangePage}
                            rowsPerPage={rowsPerPage}
                            rowsPerPageOptions={[3]}
                            sx={{
                                backgroundColor: "background.default",

                                "& .MuiIconButton-root": {
                                    color: "red",
                                },

                                "& .MuiIconButton-root.Mui-disabled": {
                                    color: "#f5b5b5",
                                },
                            }}
                        />
                    </>
                )}
            </Paper>
        </Box>
    );
};

export default Contact;