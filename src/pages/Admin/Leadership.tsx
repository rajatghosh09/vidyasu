import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, Stack, TextField, Typography, Card, CardContent, CardMedia, FormControl, FormLabel, FormHelperText, CircularProgress, IconButton, } from "@mui/material";
import { yupResolver } from "@hookform/resolvers/yup";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { leadershipValidation } from "../../Service/validation/leadership.validation";
import { useAppDispatch, useAppSeletor } from "../../Hooks/utils/redux";
import { addLeadership, deleteLeadership, fetchLeadership, updateLeadership } from "../../Hooks/Redux-Toolkit/Slice/leadership.slice";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";




const Leadership = () => {
  const dispatch = useAppDispatch();
  const { items, loading, error } = useAppSeletor((state) => state.leadership);

  const [open, setOpen] = useState(false);
  const [preview, setPreview] = useState<string>("");
  const [editId, setEditId] = useState<string | null>(null);


  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(leadershipValidation),
    defaultValues: {
      name: "",
      department: "",
      image: undefined,
    },
  });


  useEffect(() => {
    dispatch(fetchLeadership());
  }, [dispatch]);


  //SUBMIT
  const onSubmit = async (data: any) => {
    try {
      const formData = {
        name: data.name,
        department: data.department,
        image: data.image,
      };

      console.log("fromdata from leadersubmit", formData);


      if (editId) {
        await dispatch(
          updateLeadership({
            id: editId,
            data: {
              ...formData,
              // image: preview,
            },
          })
        );
      } else {
        await dispatch(addLeadership(formData));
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
  const handleEdit = (leadership: any) => {
    setEditId(leadership.$id);

    //It stores the data when you click the edit button. Without it, visible only the previous data which I wrote before
    reset({
      name: leadership.name,
      department: leadership.department,
      // image: undefined,
    });

    setPreview(leadership.image);
    setOpen(true);
    console.log("handle edit from leader", setEditId);

  };


  //  DELETE 
  const handleDelete = async (id: string) => {
    await dispatch(deleteLeadership(id));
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
        <Typography variant="h3">Manage Leadership</Typography>

        <Button
          variant="contained"
          onClick={() => {
            reset();
            setPreview("");
            setEditId(null);
            setOpen(true);
          }}
        >
          Add leaders
        </Button>
      </Stack>

      {/* leadership List */}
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
            {items.map((leadership) => (
              <Card key={leadership.$id} sx={{ width: 280 }}>
                <CardMedia
                  component="img"
                  height="150"
                  image={leadership.image || "https://cdn-icons-png.flaticon.com/512/13434/13434972.png"}
                  alt={leadership.name}
                />

                <CardContent>
                  <Typography variant="h6" mt={1}>{leadership.name}</Typography>

                  <Typography mt={1} fontWeight={600}>
                    {leadership.department}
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
                        onClick={() => handleEdit(leadership)}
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
                        onClick={() => handleDelete(leadership.$id as string)}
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
        <DialogTitle>{editId ? "Edit leaders" : "Add leaders"}</DialogTitle>

        <DialogContent>
          <Stack spacing={2} mt={1}>
            {/*title */}
            <Controller
              name="name"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Name"
                  fullWidth
                  error={!!errors.name}
                  helperText={errors.name?.message}
                />
              )}
            />

            {/* description */}
            <Controller
              name="department"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="department"
                  fullWidth
                  error={!!errors.department}
                  helperText={errors.department?.message}
                />
              )}
            />



            {/* Image Upload */}
            <FormControl error={!!errors.image}>
              <FormLabel>Image</FormLabel>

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

export default Leadership