import React, { useEffect, useState } from 'react';
import {
    Box, Container, Typography, Button, Stack,
    Divider, Paper, List, ListItem, ListItemIcon,
    ListItemText, Link,
    ListItemButton
} from "@mui/material";
import { useAppSeletor } from '../../Hooks/utils/redux';
import { useLocation, useNavigate } from 'react-router-dom';

// Payment & PDF Libraries
import { useRazorpay } from "react-razorpay";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";

// Icons
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import PlayCircleOutlineIcon from '@mui/icons-material/PlayCircleOutline';
import LanguageIcon from '@mui/icons-material/Language';
import SignalCellularAltIcon from '@mui/icons-material/SignalCellularAlt';
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import ShareIcon from '@mui/icons-material/Share';

// Types
import type { ICourse } from '../../Typescript/interface/addtocart.interface';

interface LocationState {
    courseData?: ICourse;
}

const AddToCart: React.FC = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { Razorpay } = useRazorpay();
    const [coupon, setCoupon] = useState("");

    const { role } = useAppSeletor((state) => state.auth);
    const state = location.state as LocationState;
    const course = state?.courseData;

    //PDF GENERATOR LOGIC ---
    const generatePDF = (paymentId: string) => {
        const doc = new jsPDF();
        const pageWidth = doc.internal.pageSize.getWidth();

        //Header Branding
        doc.setFontSize(26);
        doc.setFont("helvetica", "bold");
        doc.setTextColor(224, 7, 2);
        doc.text("VIDYASU", 20, 20);

        //Company Details (Right Aligned)
        doc.setFontSize(9);
        doc.setFont("helvetica", "normal");
        doc.setTextColor(100);
        const rightMargin = pageWidth - 20;
        doc.text("Vidyasu@gmail.com", rightMargin, 20, { align: "right" });
        doc.text("1800-419-9108", rightMargin, 25, { align: "right" });

        // Address (Multi-line wrap)
        const address = "Eco Intelligent Park, Unit No-7E, 7th Floor, Salt Lake Sector-V, Kolkata 700091, India";
        const splitAddress = doc.splitTextToSize(address, 70);
        doc.text(splitAddress, rightMargin, 30, { align: "right" });

        //Decorative Line
        doc.setDrawColor(224, 7, 2);
        doc.setLineWidth(0.5);
        doc.line(20, 45, pageWidth - 20, 45);

        //Receipt Title & Date
        doc.setFontSize(18);
        doc.setTextColor(0);
        doc.setFont("helvetica", "bold");
        doc.text("PURCHASE RECEIPT", 20, 60);

        doc.setFontSize(10);
        doc.setFont("helvetica", "normal");
        doc.setTextColor(120);
        doc.text(`Receipt No: ${paymentId.substring(4, 12).toUpperCase()}`, 20, 67);
        doc.text(`Date: ${new Date().toLocaleString()}`, 20, 72);

        //The Details Table
        autoTable(doc, {
            startY: 80,
            margin: { left: 20, right: 20 },
            head: [['Item Description', 'Payment Details']],
            body: [
                ['Course Name', course?.coursename || "N/A"],
                ['Course Title', course?.title || "N/A"],
                ['Category', course?.coursename || "N/A"],
                ['Payment Gateway', 'Razorpay'],
                ['Transaction ID', paymentId],
                ['Total Amount', `INR ${course?.price}`],
            ],
            theme: 'striped',
            headStyles: {
                fillColor: [224, 7, 2],
                fontSize: 12,
                cellPadding: 4
            },
            bodyStyles: {
                fontSize: 10,
                cellPadding: 4
            },
            columnStyles: {
                0: { fontStyle: 'bold', textColor: [50, 50, 50] }
            }
        });

        //Status Stamp
        const finalY = (doc as any).lastAutoTable.finalY + 15;

        // Success Box
        doc.setDrawColor(0, 128, 0);
        doc.setFillColor(240, 255, 240);
        doc.roundedRect(pageWidth - 70, finalY, 50, 15, 2, 2, 'FD');
        doc.setTextColor(0, 128, 0);
        doc.setFontSize(12);
        doc.setFont("helvetica", "bold");
        doc.text("PAID SUCCESS", pageWidth - 45, finalY + 10, { align: "center" });

        //Thank You Footer
        doc.setTextColor(0);
        doc.setFontSize(11);
        doc.setFont("helvetica", "italic");
        doc.text("Thank you for your enrollment!", pageWidth / 2, finalY + 40, { align: "center" });

        doc.setFontSize(9);
        doc.setFont("helvetica", "normal");
        doc.setTextColor(150);
        doc.text("This is a computer-generated receipt and does not require a physical signature.", pageWidth / 2, finalY + 50, { align: "center" });

        // Save PDF
        doc.save(`Receipt_${course?.coursename.replace(/\s+/g, '_')}.pdf`);
    };

    //RAZORPAY PAYMENT LOGIC
    const handlePayment = async () => {
        if (!course || !Razorpay) {
            alert("Payment gateway is loading...");
            return;
        }

        const options: any = {
            key: "rzp_test_SQNJ47MZvMfJT4",
            amount: Number(course.price) * 100,
            currency: "INR",
            name: "Vidyasu",
            description: `Payment for ${course.title}`,
            handler: function (response: any) {
                alert("Payment Successful!");
                generatePDF(response.razorpay_payment_id);
                navigate("/allcourses");
            },
            prefill: {
                name: "Rajat Ghosh",
                email: "rajat@example.com",
            },
            theme: {
                color: "primary.main",
            },
        };

        const rzp = new (Razorpay as any)(options);

        // ERROR HANDLING SECTION
        rzp.on('payment.failed', function (response: any) {
            // This triggers if the payment actually fails at the bank level
            console.error("Payment Error Code:", response.error.code);
            console.error("Description:", response.error.description);
            console.error("Source:", response.error.source);
            console.error("Step:", response.error.step);
            console.error("Reason:", response.error.reason);
            alert(`Payment could not be completed: ${response.error.description}`);
        });

        rzp.open();
    };

    // AUTH PROTECTION
    useEffect(() => {
        if (role !== "user") {
            navigate("/auth/login", { replace: true, state: { from: location.pathname } });
        }
    }, [role, navigate, location]);

    if (role !== "user" || !course) return null;

    return (
        <Box sx={{ bgcolor: "background.default", minHeight: "100vh", pb: 10 }}>
            <Container maxWidth="lg">
                <Box sx={{
                    display: "flex",
                    flexDirection: { xs: "column", md: "row" },
                    gap: 4,
                    alignItems: "flex-start"
                }}>

                    {/* LEFT SIDE: Course Details */}
                    <Box sx={{ flex: 1, width: "100%", mt: 6 }}>
                        <Typography variant="h3" sx={{ mb: 3, fontSize: '36px', fontWeight: 700, color: 'text.secondary' }}>
                            About Course
                        </Typography>
                        <Typography variant="body1" sx={{ lineHeight: 1.8, mb: 4, color: '#555' }}>
                            Learn the inner workings of {course.title}. This course is structured to provide
                            both theoretical depth and practical excellence. You will build real-world projects
                            to enhance your professional portfolio.
                        </Typography>

                        <Typography variant="h6" sx={{ mb: 2, color: 'text.secondary' }}>What will you learn?</Typography>
                        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2 }}>
                            {["Industry standard workflows", "Real-world project execution", "Advanced tools", "Portfolio building"].map((item) => (
                                <Stack key={item} direction="row" spacing={1} alignItems="center" sx={{ width: { xs: "100%", sm: "48%" } }}>
                                    <CheckCircleOutlineIcon sx={{ color: "primary.main", fontSize: 20 }} />
                                    <Typography variant="body1" sx={{ color: 'text.secondary' }}>{item}</Typography>
                                </Stack>
                            ))}
                        </Box>

                        <Divider sx={{ my: 6 }} />

                        <Typography variant="h6" sx={{ mb: 3, color: 'text.secondary' }}>Course Curriculum</Typography>
                        <Paper variant="outlined" sx={{ borderRadius: 2, overflow: 'hidden' }}>
                            <List disablePadding>
                                {[
                                    { title: "Introduction", time: "10:30", url: "https://www.youtube.com/watch?v=truRwcI7-kg" },
                                    { title: "Setup", time: "35:15", url: "https://www.youtube.com/watch?v=truRwcI7-kg" },
                                    { title: "First Project", time: "50:00", url: "https://www.youtube.com/watch?v=truRwcI7-kg" }
                                ].map((lesson, index) => (
                                    <ListItem
                                        key={index}
                                        divider={index !== 2}
                                        disablePadding // Use this to remove default padding since we use ListItemButton
                                    >
                                        <ListItemButton
                                            onClick={() => window.open(lesson.url, "_blank")}
                                            sx={{
                                                '&:hover': { bgcolor: 'secondary.main' },
                                                py: 2,
                                            }}
                                        >
                                            <ListItemIcon>
                                                <PlayCircleOutlineIcon sx={{ color: 'primary.main' }} />
                                            </ListItemIcon>
                                            <ListItemText
                                                primary={lesson.title}
                                                primaryTypographyProps={{ color: 'text.secondary', fontWeight: 500 }}
                                            />
                                            <Typography variant="caption" sx={{ color: 'gray' }}>
                                                {lesson.time}
                                            </Typography>
                                        </ListItemButton>
                                    </ListItem>
                                ))}
                            </List>
                        </Paper>
                    </Box>

                    {/* RIGHT SIDE: Payment Card */}
                    <Box sx={{
                        width: { xs: "100%", md: "380px" },
                        position: { xs: "static", md: "sticky" },
                        top: 100,
                        zIndex: 10,
                        mt: { xs: 4, md: -12 }
                    }}>
                        <Paper elevation={10} sx={{ borderRadius: 4, overflow: 'hidden', border: 'none', bgcolor: '#fff' }}>
                            <Box
                                component="img"
                                src={course.image || "https://via.placeholder.com/400x250"}
                                sx={{ width: '100%', height: 220, objectFit: 'cover' }}
                            />

                            <Box sx={{ p: 3 }}>
                                <Stack direction="row" spacing={2} alignItems="baseline" mb={2}>
                                    <Typography variant="h3" sx={{ fontSize: '32px', fontWeight: 800, color: 'primary.main' }}>
                                        ${course.price}
                                    </Typography>
                                    <Typography variant="body1" sx={{ textDecoration: 'line-through', color: 'gray' }}>$89.99</Typography>
                                </Stack>

                                <Button
                                    variant="contained"
                                    fullWidth
                                    onClick={handlePayment}
                                    sx={{
                                        py: 2, fontWeight: 700, borderRadius: '10px',
                                        bgcolor: 'primary.main', mb: 2,
                                        '&:hover': { bgcolor: '#b30602' }
                                    }}
                                >
                                    Buy Course Now
                                </Button>

                                <Typography variant="body2" sx={{ textAlign: 'center', mb: 3, color: 'gray' }}>30-Day Money-Back Guarantee</Typography>

                                <Typography variant="h6" sx={{ fontWeight: 600, mb: 1, color: '#000', fontSize: '18px' }}>
                                    This course includes:
                                </Typography>

                                <Stack spacing={0}>
                                    <FeatureItem icon={<PlayCircleOutlineIcon />} label="Lectures" value="40" />
                                    <FeatureItem icon={<AccessTimeIcon />} label="Duration" value="4h 50m" />
                                    <FeatureItem icon={<SignalCellularAltIcon />} label="Skill level" value="Beginner" />
                                    <FeatureItem icon={<LanguageIcon />} label="Language" value="English" />
                                    <FeatureItem icon={<CalendarMonthIcon />} label="Deadline" value="30 Nov 2025" />
                                    <FeatureItem icon={<WorkspacePremiumIcon />} label="Certificate" value="Yes" />
                                </Stack>

                                <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mt: 3, mb: 2 }}>
                                    <Link href="#" underline="none" sx={{ display: 'flex', alignItems: 'center', gap: 1, color: '#6366f1', fontWeight: 600, fontSize: '14px' }}>
                                        <ShareIcon sx={{ fontSize: 18 }} /> Share this course
                                    </Link>
                                    <Typography sx={{ color: '#ff7043', fontWeight: 600, cursor: 'pointer', textDecoration: 'underline', fontSize: '14px' }}>
                                        Applycoupon
                                    </Typography>
                                </Stack>

                                <Box sx={{ display: 'flex', mt: 2, borderRadius: '8px', overflow: 'hidden', border: '1px solid #ddd' }}>
                                    <Box
                                        component="input"
                                        placeholder="Enter Coupon Code"
                                        value={coupon}
                                        onChange={(e: any) => setCoupon(e.target.value)}
                                        sx={{ flex: 1, border: 'none', outline: 'none', px: 2, py: 1.5, fontSize: '14px', color: '#666' }}
                                    />
                                    <Button
                                        variant="contained"
                                        sx={{ bgcolor: '#001e3c', borderRadius: 0, textTransform: 'none', px: 3, '&:hover': { bgcolor: '#001529' } }}
                                    >
                                        Apply now
                                    </Button>
                                </Box>
                            </Box>
                        </Paper>
                    </Box>
                </Box>
            </Container>
        </Box>
    );
};

// Sub-component for Feature Rows
const FeatureItem: React.FC<{ icon: React.ReactNode; label: string; value: string }> = ({ icon, label, value }) => (
    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', py: 1.5, borderBottom: '1px solid #e0e0e0' }}>
        <Stack direction="row" spacing={1.5} alignItems="center">
            <Box sx={{ display: 'flex' }}>
                {React.isValidElement(icon) && React.cloneElement(icon as React.ReactElement<any>, {
                    sx: { fontSize: 18, color: "primary.main" }
                })}
            </Box>
            <Typography sx={{ color: '#757575', fontSize: '14px', fontWeight: 500 }}>{label}</Typography>
        </Stack>
        <Typography sx={{ color: '#9e9e9e', fontSize: '14px' }}>{value}</Typography>
    </Box>
);

export default AddToCart;