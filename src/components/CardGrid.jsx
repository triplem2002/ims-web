import { Grid } from "@mui/material";
import WarehouseCard from "./WarehouseCard";
import NewCard from "./NewCard";

export default function CardGrid({ warehouses, onDetails, onEdit, onAdded}) {
  
  return (
    <Grid container spacing={3}>
      <Grid item xs={12} sm={6} md={4} lg={3} key="new">
        <NewCard onAdded={onAdded}/>
      </Grid>

      {warehouses.map((warehouse) => (
        <Grid item xs={12} sm={6} md={4} lg={3} key={warehouse.warehouseId}>
          <WarehouseCard 
            warehouse={warehouse}
            onDetails={() => onDetails(warehouse)}
            onEdit={() => onEdit(warehouse)}
          />
        </Grid>
      ))}
    </Grid>
  );
}