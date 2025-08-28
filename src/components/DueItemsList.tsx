import {
  Box,
  Typography,
  Paper,
  Divider,
  Button,
  Chip,
  Skeleton,
  Link,
} from "@mui/material";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import type { Quiz } from "../shared/types/extra";

interface DueItemsListProps {
  quizzes: Quiz[];
  loading: boolean;
}

const DueItemsList: React.FC<DueItemsListProps> = ({ quizzes, loading }) => {

  // Format date to readable format
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
  };

  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 2, md: 3 },
        borderRadius: 2,
        height: "100%",
      }}
    >
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
        <Typography variant="h6" fontWeight="medium">
          Whats Due
        </Typography>
        <Link
          href="#"
          underline="none"
          sx={{
            fontWeight: "bold",
            color: "primary.light",
            fontSize: "1.2rem",
          }}
        >
          All
        </Link>
      </Box>

      <Divider sx={{ mb: 3 }} />

      {loading
        ? // Loading skeleton
        Array.from(new Array(2)).map((_, index) => (
          <Box key={index} sx={{ mb: 4 }} data-testid="skeleton">
            <Skeleton variant="text" width="50%" height={30} />
            <Skeleton variant="text" width="70%" />
            <Skeleton variant="text" width="40%" />
            <Skeleton
              variant="rectangular"
              width="100%"
              height={40}
              sx={{ mt: 2, borderRadius: 1 }}
            />
          </Box>
        ))
        : // Quizzes list
        quizzes.map((quiz, index) => (
          <Box key={quiz._id} sx={{ mb: 4 }}>
            <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
              <Chip
                icon={<AccessTimeIcon fontSize="small" />}
                label={formatDate(quiz.dueDate)}
                size="small"
                sx={{
                  bgcolor: "rgba(0, 204, 198, 0.1)",
                  color: "secondary.main",
                  fontWeight: "medium",
                  mr: 1,
                }}
              />
            </Box>

            <Typography variant="h6" sx={{ fontSize: "1.1rem", mb: 0.5 }}>
              {quiz.title}
            </Typography>

            <Typography variant="body2" color="text.secondary" gutterBottom>
              <strong>Course</strong> {quiz.course}
            </Typography>

            <Typography variant="body2" color="text.secondary" gutterBottom>
              <strong>Topic</strong> {quiz.topic}
            </Typography>

            <Typography variant="body2" color="text.secondary" gutterBottom>
              <strong>Due</strong> {formatDate(quiz.dueDate)}
            </Typography>

            <Button
              variant="contained"
              color={index === 0 ? "primary" : "secondary"}
              fullWidth
              sx={{
                mt: 2,
                py: 1.2,
                fontWeight: "bold",
                borderRadius: 1.5,
                background: "transparent",
                border: "2px solid #00CCC6",
                color: "#00CCC6",
                boxShadow: "none",
                "&:hover": {
                  background:
                    "linear-gradient(90deg, #00B5B0 0%, #3AEBE5 100%)",
                  boxShadow: "0px 4px 8px rgba(0, 204, 198, 0.3)",
                  color: "white",
                },
              }}
            >
              {index === 0
                ? "Start Quiz"
                : "Solve Assignment"}
            </Button>
          </Box>
        ))}
    </Paper>
  );
};

export default DueItemsList;
