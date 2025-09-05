import React, { useState } from "react";
import { ViewComfy } from "@mui/icons-material";
import {
  IconButton,
  Menu,
  MenuItem,
  Tooltip,
} from "@mui/material";

const DensitySelector = ({ density, setDensity }) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const handleClick = (event) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);

  const handleSelect = (newDensity) => {
    setDensity(newDensity);
    handleClose();
  };

  return (
    <>
      <Tooltip title="Change density">
        <IconButton onClick={handleClick}>
          <ViewComfy />
        </IconButton>
      </Tooltip>
      <Menu anchorEl={anchorEl} open={open} onClose={handleClose}>
        <MenuItem
          selected={density === "compact"}
          onClick={() => handleSelect("compact")}
        >
          Compact
        </MenuItem>
        <MenuItem
          selected={density === "standard"}
          onClick={() => handleSelect("standard")}
        >
          Standard
        </MenuItem>
        <MenuItem
          selected={density === "comfortable"}
          onClick={() => handleSelect("comfortable")}
        >
          Comfortable
        </MenuItem>
      </Menu>
    </>
  );
};

export default DensitySelector;