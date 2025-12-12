import {Card, CardContent, CardActions, Typography, Button, Box, CircularProgress, IconButton} from "@mui/material";
import CenteredButton from "./CenteredButton";

export default function WarehouseCard({warehouse, onDetails, onEdit}) {

  return (
    <Card sx={{ width: 300, display: "flex", flexDirection: "column" }}>
      
      <CardContent sx={{ flexGrow: 1 }}>
        {/* Title */}
        <Typography variant="h6" gutterBottom>
          {warehouse.name}
        </Typography>

        {/* Percentage Row */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            mt: 2
          }}
        >
          {/* Inventory Text */}
          <Typography variant="body1">
            Inventory: <strong>{"" + warehouse.numItems}</strong>
          </Typography>

          {/* Circular Percentage Indicator */}
          <Box
            sx={{
              position: "relative",
              display: "inline-flex"
            }}
          >
            <CircularProgress variant="determinate" value={warehouse.capacity > 0 ? warehouse.capacity : 0} size={75} />
            <Box
              sx={{
                top: 0,
                left: 0,
                bottom: 0,
                right: 0,
                position: "absolute",
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}
            >
              <Typography variant="subtitle2" component="div">
                {`${warehouse.capacity > 0 ? Math.trunc(warehouse.capacity) : 0}%`}
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* Location */}
        <Typography
          align="left"
          variant="caption"
          color="text.secondary"
          sx={{ display: "block", mt: 4 }}
        >
          Location: {warehouse.location}
        </Typography>
        {/* MaxCapacity */}
        <Typography
          align="left"
          variant="caption"
          color="text.secondary"
          sx={{ display: "block", mt: 1 }}
        >
          Max Capacity: {"" + warehouse.maxCapacity}
        </Typography>
      </CardContent>

      {/* Detailed View Button */}
      <CardActions sx={{ justifyContent: "flex-end", p: 2 }}>
        {/* Edit Button */}
        <CenteredButton 
          text="Edit"
          onClick={() =>onEdit(warehouse)}
        />
        <CenteredButton 
        text="View" 
        onClick={()=>onDetails(warehouse)}
        />
      </CardActions>
    </Card>
  );
}