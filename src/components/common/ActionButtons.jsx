import React from 'react';
import { IconButton, Stack, Tooltip } from '@mui/material';

const ActionButtons = ({ 
  onEdit, 
  onDelete, 
  editTooltip = "Edit", 
  deleteTooltip = "Delete",
  size = "small",
  color = "default" 
}) => {
  return (
    <Stack direction="row" spacing={0.5}>
      {onEdit && (
        <Tooltip title={editTooltip}>
          <IconButton 
            onClick={onEdit} 
            size={size}
            color={color}
            className="text-gray-600 hover:text-blue-600"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>
            </svg>
          </IconButton>
        </Tooltip>
      )}
      {onDelete && (
        <Tooltip title={deleteTooltip}>
          <IconButton 
            onClick={onDelete} 
            size={size}
            color={color}
            className="text-gray-600 hover:text-red-600"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
            </svg>
          </IconButton>
        </Tooltip>
      )}
    </Stack>
  );
};

export default ActionButtons;