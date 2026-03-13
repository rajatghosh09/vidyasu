import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, Stack, TextField, Typography, Card, CardContent, CardMedia, FormControl, FormLabel, FormHelperText, CircularProgress, IconButton, } from "@mui/material";
import { Controller, useForm } from "react-hook-form";
import { useAppDispatch, useAppSeletor } from "../../Hooks/utils/redux";
import { yupResolver } from "@hookform/resolvers/yup";
import { blogValidation } from "../../Service/validation/blog.validation";
import { useEffect, useState } from "react";
import { addBlog, deleteBlog, fetchBlog, updateBlog } from "../../Hooks/Redux-Toolkit/Slice/blog.slice";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";




const AdminBlog = () => {
    const dispatch = useAppDispatch();
    const { items, loading, error } = useAppSeletor((state) => state.blog);
    // console.log("items from adminblog", items);
    

    const [open, setOpen] = useState(false);
    const [preview, setPreview] = useState<string>("");
    const [editId, setEditId] = useState<string | null>(null);

    const {
        control,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(blogValidation),
        defaultValues: {
            title: "",
            description: "",
            image: undefined,
        },
    });

    useEffect(() => {
        dispatch(fetchBlog());
    }, [dispatch]);

    //SUBMIT
    const onSubmit = async (data: any) => {
        try {
            const formData = {
                title: data.title,
                description: data.description,
                image: data.image,
            };

            console.log("fromdata from blogsubmit", formData);


            if (editId) {
                await dispatch(
                    updateBlog({
                        id: editId,
                        data: {
                            ...formData,
                            // image: preview,
                        },
                    })
                );
            } else {
                await dispatch(addBlog(formData));
            }

            setOpen(false);
            setEditId(null);
            setPreview("");
            reset();
        } catch (error) {
            console.log(error);
        }
    };


    // EDIT 
    const handleEdit = (blog: any) => {
        setEditId(blog.$id);

        //It stores the data when you click the edit button. Without it, visible only the previous data which I wrote before
        reset({
            title: blog.title,
            description: blog.description,
            // image: undefined,
        });

        setPreview(blog.image);
        setOpen(true);
        // console.log("handle edit from blog", setEditId);

    };

    //  DELETE 
    const handleDelete = async (id: string) => {
        await dispatch(deleteBlog(id));
    };


    return (
        <Box p={4}>
            {/* Header */}
            <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                mb={4}
            >
                <Typography variant="h3">Manage Blog</Typography>

                <Button
                    variant="contained"
                    onClick={() => {
                        reset();
                        setPreview("");
                        setEditId(null);
                        setOpen(true);
                    }}
                >
                    Add Blog
                </Button>
            </Stack>

            {/* blog List */}
            {
                loading ? (
                    <Box
                        display="flex"
                        justifyContent="center"
                        alignItems="center"
                        minHeight="300px"
                    >
                        <CircularProgress size={35} sx={{ color: "primary.main" }} />
                    </Box>
                ) : error ? (
                    <Typography color="error" align="center">
                        {error}
                    </Typography>
                ) : (
                    <Stack direction="row" flexWrap="wrap" gap={3}>
                        {items.map((blog) => (
                            <Card key={blog.$id} sx={{ width: 280 }}>
                                <CardMedia
                                    component="img"
                                    height="150"
                                    image={blog.image || "https://cdn-icons-png.flaticon.com/512/13434/13434972.png"}
                                    alt={blog.title}
                                />

                                <CardContent>
                                    <Typography mt={1}>{blog.$createdAt.slice(0, 10)}</Typography>

                                    <Typography variant="h6" mt={1}>{blog.title}</Typography>

                                    <Typography mt={1} fontWeight={600}>
                                        {blog.description}
                                    </Typography>

                                    <Stack
                                        direction="row"
                                        justifyContent="space-between"
                                        alignItems="center"
                                        mt={3}
                                    >
                                        <Stack direction="row" spacing={1}>
                                            {/* Edit Icon */}
                                            <IconButton
                                                size="small"
                                                color="primary"
                                                onClick={() => handleEdit(blog)}
                                                sx={{
                                                    border: "1px solid #E0E0E0",
                                                    borderRadius: 2,
                                                    "&:hover": {
                                                        backgroundColor: "primary.main",
                                                        color: "#fff",
                                                    }
                                                }}
                                            >
                                                <EditIcon fontSize="small" />
                                            </IconButton>

                                            {/* Delete Icon */}
                                            <IconButton

                                                size="small"
                                                color="error"
                                                onClick={() => handleDelete(blog.$id as string)}
                                                sx={{
                                                    border: "1px solid #E0E0E0",
                                                    borderRadius: 2,
                                                    "&:hover": {
                                                        backgroundColor: "primary.main",
                                                        color: "#fff",
                                                    }
                                                }}
                                            >
                                                <DeleteIcon fontSize="small" />
                                            </IconButton>
                                        </Stack>
                                    </Stack>
                                </CardContent>
                            </Card>
                        ))}
                    </Stack>)
            }

            {/* Dialog */}
            <Dialog open={open} onClose={() => setOpen(false)} fullWidth>
                <DialogTitle>{editId ? "Edit Blog" : "Add Blog"}</DialogTitle>

                <DialogContent>
                    <Stack spacing={2} mt={1}>
                        {/*title */}
                        <Controller
                            name="title"
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    {...field}
                                    label="Course Name"
                                    fullWidth
                                    error={!!errors.title}
                                    helperText={errors.title?.message}
                                />
                            )}
                        />

                        {/* description */}
                        <Controller
                            name="description"
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    {...field}
                                    label="description"
                                    fullWidth
                                    error={!!errors.description}
                                    helperText={errors.description?.message}
                                />
                            )}
                        />



                        {/* Image Upload */}
                        <FormControl error={!!errors.image}>
                            <FormLabel>blog Image</FormLabel>

                            {preview && (
                                <Box mt={2}>
                                    <Box
                                        component="img"
                                        src={preview}
                                        alt="Preview"
                                        sx={{
                                            width: "100%",
                                            height: 150,
                                            objectFit: "cover",
                                            borderRadius: 2,
                                        }}
                                    />
                                </Box>
                            )}

                            <Controller
                                name="image"
                                control={control}
                                render={({ field }) => (
                                    <Button variant="contained" component="label" disabled={editId !== null}>
                                        Upload Image
                                        <input
                                            hidden
                                            type="file"
                                            accept="image/*"
                                            onChange={(e) => {
                                                const files = e.target.files;
                                                field.onChange(files);

                                                if (files && files.length > 0) {
                                                    setPreview(URL.createObjectURL(files[0]));
                                                }
                                            }}
                                        />
                                    </Button>
                                )}
                            />

                            {errors.image && (
                                <FormHelperText>{errors.image.message as string}</FormHelperText>
                            )}
                        </FormControl>
                    </Stack>
                </DialogContent>

                <DialogActions>
                    <Button
                        onClick={() => {
                            setOpen(false);
                            setEditId(null);
                            setPreview("");
                            reset();
                        }}
                    >
                        Cancel
                    </Button>

                    <Button
                        variant="contained"
                        onClick={handleSubmit(onSubmit)}
                        disabled={loading}
                    >
                        {loading ? <CircularProgress size={20} sx={{ color: "primary.main" }} /> : "Save"}
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    )
}

export default AdminBlog