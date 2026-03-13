// import { Card, CardContent, CardMedia, Typography, Stack } from "@mui/material";

// interface Props {
//   image: string;
//   title: string;
//   category: string;
//   price: string;
// }

// const CourseCard: React.FC<Props> = ({
//   image,
//   title,
//   category,
//   price,
// }) => {
//   return (
//     <Card sx={{ overflow: "hidden" }}>
//       <CardMedia component="img" height="180" image={image} alt={title} />

//       <CardContent>
//         <Typography variant="body1" sx={{ fontSize: 14, color: "#E00702" }}>
//           {category}
//         </Typography>

//         <Typography variant="subtitle1" sx={{ mt: 1, fontWeight: 600 }}>
//           {title}
//         </Typography>

//         {/* <Typography variant="body1" mt={1}>
//           {lessons} Lessons · {students} Students
//         </Typography> */}

//         <Stack direction="row" justifyContent="space-between" mt={2}>
//           <Typography sx={{ fontWeight: 600, color: "primary.main" }}>
//             {price}
//           </Typography>
//         </Stack>
//       </CardContent>
//     </Card>
//   );
// };

// export default CourseCard;


import { Card, CardContent, CardMedia, Typography, Stack, Box } from "@mui/material";

interface Props {
  image: string;
  title: string;
  category: string;
  price: string;
}

const CourseCard: React.FC<Props> = ({
  image,
  title,
  category,
  price,
}) => {
  return (
    <Card
      sx={{
        borderRadius: 4,
        border: "1px solid #E5E5E5",
        boxShadow: "none",
        transition: "all 0.3s ease",
        "&:hover": {
          boxShadow: "0px 10px 30px rgba(0,0,0,0.08)",
          transform: "translateY(-6px)",
        },
      }}
    >
      {/* Image */}
      <Box sx={{ p: 2, pb: 0 }}>
        <CardMedia
          component="img"
          image={image}
          alt={title}
          sx={{
            height: 180,
            borderRadius: 3,
            objectFit: "cover",
          }}
        />
      </Box>

      <CardContent sx={{ pt: 2 }}>
        {/* Category */}
        <Typography
          variant="body2"
          sx={{
            fontSize: 13,
            fontWeight: 600,
            color: "#3AA6B9",
            textTransform: "capitalize",
          }}
        >
          {category}
        </Typography>

        {/* Title */}
        <Typography
          variant="subtitle1"
          sx={{
            mt: 1,
            fontWeight: 600,
            fontSize: 18,
            lineHeight: 1.4,
            minHeight: 48,
            color: "#000",
          }}
        >
          {title}
        </Typography>

        {/* Divider Line */}
        <Box
          sx={{
            borderBottom: "1px solid #eee",
            mt: 2,
          }}
        />

        {/* Price */}
        <Stack direction="row" justifyContent="flex-end" mt={2}>
          <Typography
            sx={{
              fontWeight: 700,
              fontSize: 18,
              color: "#1A80ED",
            }}
          >
            
            ${price}
          </Typography>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default CourseCard;