import { Paper } from "@mui/material";
// import type CardProps from "../../../Typescript/interface/card.interface";
import type React from "react";




const Cards = ({ children }: {children: React.ReactNode}) => {
    return (
        <Paper
            elevation={0}
            sx={{
                p: 3,
                transition: "all 0.25s ease",
                // ...(hover && {
                    cursor: "pointer",
                    "&:hover": {
                        transform: "translateY(-4px)",
                        boxShadow: "0 10px 20px rgba(0,0,0,0.08)",
                    },
                // }),
            }}
        >
            {children}
        </Paper>
    );
};

export default Cards;
