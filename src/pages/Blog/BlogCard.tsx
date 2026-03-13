import { Card, CardContent, CardMedia, Typography, Stack } from "@mui/material";

interface Props {
  image: string;
  title: string;
  description: string;
  createdAt: string
}

const BlogCard: React.FC<Props> = ({
  image,
  title,
  description,
  createdAt,
}) => {
  return (

    <Card
      sx={{
        borderRadius: 4,
        border: "1px solid #E5E5E5",
        boxShadow: "none",
        transition: "0.3s",
        "&:hover": {
          boxShadow: "0px 10px 30px rgba(0,0,0,0.08)",
          transform: "translateY(-5px)",
        },
      }}
    >
      <CardMedia
        component="img"
        image={image}
        alt={title}
        sx={{
          height: 180,
          objectFit: "cover",
          borderTopLeftRadius: 16,
          borderTopRightRadius: 16,
        }}
      />

        <CardContent sx={{ p: 3 }}>

        {/* Category + Date Row */}
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          mb={2}
        >
          <Typography
            sx={{
              px: 2,
              py: 0.5,
              borderRadius: "20px",
              backgroundColor: "#E9E4F5",
              fontSize: 13,
              fontWeight: 500,
            }}
          >
            {title}
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
          >
            {createdAt}
          </Typography>
        </Stack>

        {/* Title */}
        <Typography
          sx={{
            fontSize: 20,
            fontWeight: 600,
            color: "text.secondary",
            lineHeight: 1.4,
            minHeight: 60,
          }}
        >
          {description}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default BlogCard;