import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, Stack, TextField, Typography, Card, CardContent, CardMedia, IconButton, FormControl, FormLabel, FormHelperText, } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

import { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import { useAppDispatch, useAppSeletor } from "../../Hooks/utils/redux";
import { fetchCourse, addCourse, updateCourse, deleteCourse, } from "../../Hooks/Redux-Toolkit/Slice/courses.slice";
import { CourseValidation } from "../../Service/validation/course.validation";
// import { bucket, ID } from "../../lib/appwrite-config";

import { CircularProgress } from '@mui/material';


const Course = () => {
  const dispatch = useAppDispatch();
  const { items, loading, error } = useAppSeletor((state) => state.course);

  const [open, setOpen] = useState(false);
  const [preview, setPreview] = useState<string>("");
  const [editId, setEditId] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(CourseValidation),
    defaultValues: {
      coursename: "",
      title: "",
      price: "",
      image: undefined,
    },
  });

  useEffect(() => {
    dispatch(fetchCourse());
  }, [dispatch]);

  //SUBMIT
  const onSubmit = async (data: any) => {
    try {
      const formData = {
        coursename: data.coursename,
        title: data.title,
        price: data.price,
        image: data.image,
      };

      if (editId) {
        await dispatch(
          updateCourse({
            id: editId,
            data: {
              ...formData,
              // image: preview,
            },
          })
        );
      } else {
        await dispatch(addCourse(formData));
      }

      setOpen(false);
      setEditId(null);
      setPreview("");
      reset();
    } catch (error) {
      console.log(error);
    }
  };

  // ================= EDIT =================
  const handleEdit = (course: any) => {
    setEditId(course.$id);

    reset({
      coursename: course.coursename,
      title: course.title,
      price: course.price,
      // image: undefined,
    });

    setPreview(course.image);
    setOpen(true);
  };

  // ================= DELETE =================
  const handleDelete = async (id: string) => {
    await dispatch(deleteCourse(id));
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
        <Typography variant="h3">Manage Courses</Typography>

        <Button
          variant="contained"
          onClick={() => {
            reset();
            setPreview("");
            setEditId(null);
            setOpen(true);
          }}
        >
          Add Course
        </Button>
      </Stack>

      {/* Course List */}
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
            {items.map((course) => (
              <Card key={course.$id} sx={{ width: 280 }}>
                <CardMedia
                  component="img"
                  height="150"
                  image={course.image || "https://cdn-icons-png.flaticon.com/512/13434/13434972.png"}
                  alt={course.title}
                />
                <CardContent>
                  <Typography variant="h6">{course.coursename}</Typography>

                  <Typography mt={1}>{course.title}</Typography>

                  <Typography mt={1} fontWeight={600}>
                    ${course.price}
                  </Typography>

                  <Stack direction="row" mt={2} spacing={1}>
                    <IconButton color="primary" onClick={() => handleEdit(course)}>
                      <EditIcon />
                    </IconButton>

                    <IconButton
                      color="error"
                      onClick={() => handleDelete(course.$id as string)}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </Stack>
                </CardContent>
              </Card>
            ))}
          </Stack>)
      }

      {/* Dialog */}
      <Dialog open={open} onClose={() => setOpen(false)} fullWidth>
        <DialogTitle>{editId ? "Edit Course" : "Add Course"}</DialogTitle>

        <DialogContent>
          <Stack spacing={2} mt={1}>
            {/* Course Name */}
            <Controller
              name="coursename"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Course Name"
                  fullWidth
                  error={!!errors.coursename}
                  helperText={errors.coursename?.message}
                />
              )}
            />

            {/* Title */}
            <Controller
              name="title"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Title"
                  fullWidth
                  error={!!errors.title}
                  helperText={errors.title?.message}
                />
              )}
            />

            {/* Price */}
            <Controller
              name="price"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Price"
                  fullWidth
                  error={!!errors.price}
                  helperText={errors.price?.message}
                />
              )}
            />

            {/* Image Upload */}
            <FormControl error={!!errors.image}>
              <FormLabel>Course Image</FormLabel>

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
  );
};

export default Course;
