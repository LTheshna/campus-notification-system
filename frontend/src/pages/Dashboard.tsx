import { useState } from "react";
import {
  Container,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
} from "@mui/material";


import NotificationCard from "../components/NotificationCard";

export default function Dashboard() {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [notifications, setNotifications] = useState([
    {
      ID: "1",
      Type: "Placement",
      Message: "Tesla Inc. hiring",
      Timestamp: "2026-06-17",
      viewed: false,
    },
    {
      ID: "2",
      Type: "Result",
      Message: "End Semester Results",
      Timestamp: "2026-06-17",
      viewed: true,
    },
    {
      ID: "3",
      Type: "Event",
      Message: "Tech Fest",
      Timestamp: "2026-06-17",
      viewed: false,
    },
  ]);

  const markAsViewed = (id: string) => {
    setNotifications(
      notifications.map((notification) =>
        notification.ID === id
          ? { ...notification, viewed: true }
          : notification
      )
    );
  };

  const filteredNotifications =
  notifications.filter(notification => {

    const matchesFilter =
      filter === "All" ||
      notification.Type === filter;

      const matchesSearch =
      (
        notification.Message +
        " " +
        notification.Type
      )
        .toLowerCase()
        .includes(
          search.toLowerCase()
        );

    return (
      matchesFilter &&
      matchesSearch
    );

  });
  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Campus Notification System
      </Typography>
      <TextField
  fullWidth
  label="Search Notifications"
  value={search}
  onChange={(e) =>
    setSearch(e.target.value)
  }
  sx={{ mb: 3 }}
/>

      <FormControl sx={{ minWidth: 200, mb: 3 }}>
        <InputLabel>Filter</InputLabel>

        <Select
          value={filter}
          label="Filter"
          onChange={(e) =>
            setFilter(e.target.value)
          }
        >
          <MenuItem value="All">All</MenuItem>
          <MenuItem value="Placement">
            Placement
          </MenuItem>
          <MenuItem value="Result">
            Result
          </MenuItem>
          <MenuItem value="Event">
            Event
          </MenuItem>
        </Select>
      </FormControl>
      <Typography>
  Found: {filteredNotifications.length}
</Typography>
      {filteredNotifications.map(
        (notification) => (
          <NotificationCard
            key={notification.ID}
            type={notification.Type}
            message={notification.Message}
            timestamp={
              notification.Timestamp
            }
            viewed={notification.viewed}
            onView={() =>
              markAsViewed(
                notification.ID
              )
            }
          />
        )
      )}
    </Container>
  );
}