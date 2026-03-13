import { Box, Stack, Typography } from "@mui/material";
import cardImg from "../../../assets/images/catagories/card1.png";

import type CategoryProps from "../../../Typescript/interface/card.interface";
import Cards from "./Cards";
import { useNavigate } from "react-router-dom";


const CategoryCard: React.FC<CategoryProps> = ({ item }) => {
// console.log("item", item);

  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/allcourses");  
  };
  
  return (
     <Box
      onClick={handleClick}
      sx={{
        cursor: "pointer",
      }}
    >
    <Cards>
      <Stack spacing={1.2}>
        {/* ICON */}
        <Box
          component="img"
          src={cardImg}
          alt={item.title}
          sx={{
            width: 28,
            height: 28,
          }}
        />

        <Typography variant="subtitle1">
          {item.title}
        </Typography>

        <Typography variant="body1" sx={{ fontSize: 14 }}>
          {item.courses} Courses
        </Typography>
      </Stack>
      </Cards>
      </Box>
  );
};

export default CategoryCard;
