import React from 'react';
import { Button, Box, Select, MenuItem, Typography } from '@material-ui/core';

const Pagination = ({ page, limit, total, onPageChange, onLimitChange }) => {
  const totalPages = Math.ceil(total / limit);

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      onPageChange(newPage);
    }
  };

  const handleLimitChange = (event) => {
    onLimitChange(parseInt(event.target.value));
    onPageChange(1); // Reset to first page on limit change
  };

  return (
    <Box className="flex items-center justify-between mt-4">
      <div>
        <Typography component="span" className="mr-2">Items per page:</Typography>
        <Select
          value={limit}
          onChange={handleLimitChange}
        >
          <MenuItem value={15}>15</MenuItem>
          <MenuItem value={30}>30</MenuItem>
          <MenuItem value={50}>50</MenuItem>
        </Select>
      </div>
      <div className="flex items-center">
        <Typography component="span" className="mr-2">Page {page} of {totalPages}</Typography>
        <Button
          variant="outlined"
          color="primary"
          onClick={() => handlePageChange(page - 1)}
          disabled={page === 1}
        >
          Previous
        </Button>
        <Button
          variant="outlined"
          color="primary"
          onClick={() => handlePageChange(page + 1)}
          disabled={page === totalPages}
          className="ml-2"
        >
          Next
        </Button>
      </div>
    </Box>
  );
};

export default Pagination;