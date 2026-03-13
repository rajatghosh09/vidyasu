import { Stack, Chip, IconButton } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

const categories = [
  "Art & Design",
  "Development",
  "UI/UX Design",
  "Graphic Design",
  "Photography",
  "Web Development",
];

const BlogCatagories = () => {
  return (
    <Stack
      direction="row"
      spacing={1.5}
      alignItems="center"
      flexWrap="wrap"
    >
      {categories.map((item, i) => (
        <Chip
          key={item}
          label={item}
          clickable
          color={i === 0 ? "primary" : "default"}
          sx={{
            bgcolor: i === 0 ? "primary.main" : "text.primary",
            color: i === 0 ? "text.primary" : "#000",
            border: i === 0 ? "none" : "1px solid #E0E0E0",
            fontSize: 13,
            px: 1.2,
          }}
        />
      ))}

      <IconButton
        sx={{
          border: "1px solid #E0E0E0",
          bgcolor: "text.primary",
        }}
      >
        <SearchIcon fontSize="small" />
      </IconButton>
    </Stack>
  );
};

export default BlogCatagories;
