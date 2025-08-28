import { Box } from "@mui/material";
import ExamsBanner from "../../components/ExamsBanner";
import DueItemsList from "../../components/DueItemsList";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../shared/store";
import { useEffect, useState } from "react";
import { getAnnouncsment } from "../../shared/store/slices/AnnouncsmentSlice";
import { getQuize } from "../../shared/store/slices/quizeSlice";
import type { Announcement, Quiz } from "../../shared/types/extra";
import AnnouncementList from "../../components/AnnounceementList";


export default function Main() {
    const { Announcsments, isLoading } = useSelector((state: RootState) => state.Announcsment);
    const { quizes, isLoading: quizeLoading } = useSelector((state: RootState) => state.quize);
    const dispatch = useDispatch();

    const [Announcements, setAnnouncements] = useState<Announcement[]>([]);
    const [Quizzes, setQuizzes] = useState<Quiz[]>([]);


    useEffect(() => {
        dispatch(getAnnouncsment() as any);
        dispatch(getQuize() as any);
    }, [dispatch]);

    useEffect(() => {
        !isLoading && Announcsments && setAnnouncements(Announcsments);
    }, [Announcsments]);

    useEffect(() => {
        !quizeLoading && quizes && setQuizzes(quizes);
    }, [quizes]);


    return (
        <Box sx={{ display: "flex", flexDirection: "column" }}>
            {/* Exams Banner */}
            <ExamsBanner />
            {/* Content Area */}
            <Box
                sx={{
                    display: "flex",
                    flexDirection: { xs: "column", md: "row" },
                    gap: 3,
                }}
            >
                {/* Announcements */}
                <Box sx={{ flex: { md: 3 }, width: { xs: "100%", md: "auto" } }}>
                    <AnnouncementList
                        announcements={Announcements as Announcement[]}
                        loading={isLoading}
                    />
                </Box>

                {/* What's Due */}
                <Box sx={{ flex: { md: 1 }, width: { xs: "100%", md: "auto" } }}>
                    <DueItemsList quizzes={Quizzes} loading={quizeLoading} />
                </Box>
            </Box>
        </Box>
    )
}