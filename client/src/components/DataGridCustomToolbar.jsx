import React from "react";
import { Search } from "@mui/icons-material";
import { IconButton, TextField, InputAdornment } from "@mui/material";
import {
  Toolbar,
  ToolbarButton,
  ColumnsPanelTrigger,
  FilterPanelTrigger,
  ExportCsv,
} from "@mui/x-data-grid";
import FlexBetween from "./FlexBetween";
import DensitySelector from "./DensitySelector";

const DataGridCustomToolbar = ({
  searchInput,
  setSearchInput,
  setSearch,
  density,
  setDensity,
}) => {
  return (
    <Toolbar>
      <FlexBetween width="100%">
        <FlexBetween>
          <ColumnsPanelTrigger render={<ToolbarButton aria-label="Columns" />}>
            Columns
          </ColumnsPanelTrigger>

          <FilterPanelTrigger render={<ToolbarButton aria-label="Filters" />}>
            Filters
          </FilterPanelTrigger>

          <ExportCsv aria-label="Export CSV" />

          {/* Custom Density Selector */}
          <DensitySelector density={density} setDensity={setDensity} />
        </FlexBetween>

        <TextField
          label="Search..."
          sx={{ mb: "0.5rem", width: "15rem" }}
          onChange={(e) => setSearchInput(e.target.value)}
          value={searchInput}
          variant="standard"
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() => {
                      setSearch(searchInput);
                      setSearchInput("");
                    }}
                  >
                    <Search />
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
        />
      </FlexBetween>
    </Toolbar>
  );
};

export default DataGridCustomToolbar;