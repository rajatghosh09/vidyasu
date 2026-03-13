import { Box, Typography, Stack, } from "@mui/material";
import { FaFacebookF } from "react-icons/fa";
import { FiPhoneCall } from "react-icons/fi";

const TopBar = () => {
    return (
        <>
                <Box
                    sx={{
                        bgcolor: "primary.main",
                        py: 0.5,
                        px: 3,
                        fontSize: 16,
                        fontWeight: 400
                    }}
                >
                    <Stack direction="row" justifyContent="space-around">
                        <Typography sx={{color:"text.primary"}}><FaFacebookF />7500K Followers <FiPhoneCall /> +91-22-1234-5678</Typography>
                        <Stack direction="row" spacing={2}>
                            <Typography sx={{color:"text.primary"}}>CAMPS</Typography>
                            <Typography sx={{color:"text.primary"}}>|</Typography>
                            <Typography sx={{color:"text.primary"}}>STUDENTS</Typography>
                            <Typography sx={{color:"text.primary"}}>|</Typography>
                            <Typography sx={{color:"text.primary"}}>STAFFS</Typography>
                            <Typography sx={{color:"text.primary"}}>|</Typography>
                            <Typography sx={{color:"text.primary"}}>HELP DESK</Typography>
                        </Stack>
                    </Stack>
                </Box>
        </>
    )
}

export default TopBar