import {
    Card,
    CardContent,
    Typography,
    Button,
  } from "@mui/material";
  
  interface Props {
    type: string;
    message: string;
    timestamp: string;
    viewed: boolean;
    onView: () => void;
  }
  
  export default function NotificationCard({
    type,
    message,
    timestamp,
    viewed,
    onView,
  }: Props) {
    return (
      <Card
        sx={{
          mb: 2,
          border: viewed
            ? "1px solid gray"
            : "2px solid green",
        }}
      >
        <CardContent>
          <Typography variant="h6">
            {type}
          </Typography>
  
          <Typography>
            {message}
          </Typography>
  
          <Typography
            variant="body2"
            color="text.secondary"
          >
            {timestamp}
          </Typography>
  
          <Typography sx={{ mt: 1 }}>
            {viewed ? "Viewed" : "New"}
          </Typography>
  
          {!viewed && (
            <Button
              variant="contained"
              onClick={onView}
            >
              Mark As Viewed
            </Button>
          )}
        </CardContent>
      </Card>
    );
  }