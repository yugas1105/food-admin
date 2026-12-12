
import React, { useEffect, useState } from "react";

import {
  Box,
  Typography,
  Chip,
  CircularProgress,
} from "@mui/material";

import {
  MaterialReactTable,
  useMaterialReactTable,
} from "material-react-table";

import {
  Reviews as ReviewsIcon,
  Star,
} from "@mui/icons-material";

import API from "../API";

const Reviews = () => {
  const [allReviews, setallReviews] = useState([]);
  const [isLoading, setisLoading] = useState(false);

  // Fetch Reviews
  useEffect(() => {
    const fetchReviews = async () => {
      setisLoading(true);

      try {
        const result = await API.get("/api/fetchallreviews");
        setallReviews(result.data);
      } catch (error) {
        console.error("Error fetching reviews:", error);
      } finally {
        setisLoading(false);
      }
    };

    fetchReviews();
  }, []);

  const columns = [
    {
      header: "Sr No.",
      accessorFn: (row, index) => index + 1,
      id: "rowNumber",
      size: 70,
      enableSorting: false,
      Cell: ({ cell }) => (
        <Typography
          sx={{
            textAlign: "center",
            fontWeight: 700,
            color: "#8B6B58",
          }}
        >
          {cell.getValue()}
        </Typography>
      ),
    },
    {
      accessorKey: "customer.name",
      header: "Customer Name",
      size: 180,
      Cell: ({ cell }) => (
        <Typography sx={{ fontWeight: 700, color: "#59351F" }}>
          {cell.getValue() || "N/A"}
        </Typography>
      ),
    },
    {
      accessorKey: "food.foodname",
      header: "Dish Name",
      size: 180,
      Cell: ({ cell }) => (
        <Typography sx={{ fontWeight: 600, color: "#59351F" }}>
          {cell.getValue() || "N/A"}
        </Typography>
      ),
    },
    {
      accessorKey: "rating",
      header: "Rating",
      size: 110,
      Cell: ({ cell }) => (
        <Chip
          icon={<Star sx={{ color: "#E85D04 !important" }} />}
          label={`${cell.getValue() || 0} / 5`}
          size="small"
          sx={{
            backgroundColor: "#FFF0E2",
            color: "#E85D04",
            fontWeight: 800,
            borderRadius: 1.5,
            fontSize: 12,
          }}
        />
      ),
    },
    {
      accessorKey: "comment",
      header: "Customer Review",
      size: 350,
      Cell: ({ cell }) => (
        <Typography
          sx={{
            color: "#8B6B58",
            fontSize: 13,
            whiteSpace: "normal",
            wordBreak: "break-word",
            lineHeight: 1.6,
          }}
        >
          {cell.getValue() || "No comment provided"}
        </Typography>
      ),
    },
  ];

  const reviewTable = useMaterialReactTable({
    columns,
    data: allReviews,
    enablePagination: false,
    enableColumnActions: false,
    enableDensityToggle: false,
    enableFullScreenToggle: false,
    enableHiding: false,
    enableStickyHeader: true,

    muiTableContainerProps: {
      sx: {
        maxHeight: "calc(100vh - 260px)",
        minHeight: 200,
      },
    },

    muiTablePaperProps: {
      elevation: 0,
      sx: {
        borderRadius: 2.5,
        overflow: "hidden",
        border: "1px solid #F3E1D1",
        boxShadow: "none",
      },
    },

    muiTopToolbarProps: {
      sx: {
        backgroundColor: "#fff",
      },
    },

    muiTableHeadCellProps: {
      sx: {
        backgroundColor: "#59351F",
        color: "#fff",
        fontWeight: 800,
        fontSize: 12,
        py: 1.5,
        borderColor: "#75513B",
        "& .Mui-TableHeadCell-Content": {
          color: "#fff",
        },
      },
    },

    muiTableBodyCellProps: {
      sx: {
        whiteSpace: "normal",
        wordBreak: "break-word",
        fontSize: 12,
        color: "#59351F",
        py: 1.2,
        borderColor: "#F3E1D1",
      },
    },

    muiTableBodyRowProps: {
      sx: {
        backgroundColor: "#fff",
        "&:hover": {
          backgroundColor: "#FFF8F0 !important",
        },
      },
    },

    muiBottomToolbarProps: {
      sx: {
        backgroundColor: "#FFF8F0",
      },
    },
  });

  return (
    <Box
      sx={{
        minHeight: "calc(100vh - 68px)",
        backgroundColor: "#FFF8F0",
        pt: { xs: 3, sm: 10 },
        pb: 4,
        px: { xs: 2, sm: 3, md: 4 },
      }}
    >
      <Box sx={{ maxWidth: 1500, mx: "auto" }}>
        {/* Page Heading */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 2,
            mb: 3,
          }}
        >
          <Box>
            <Typography
              variant="h4"
              sx={{
                color: "#59351F",
                fontWeight: 800,
              }}
            >
              Customer Reviews
            </Typography>

            <Typography
              variant="body2"
              sx={{
                color: "#8B6B58",
                mt: 0.5,
              }}
            >
              View customer feedback and ratings for your dishes.
            </Typography>
          </Box>

          <Chip
            icon={
              <ReviewsIcon
                sx={{ color: "#E85D04 !important" }}
              />
            }
            label={`${allReviews.length} Total Reviews`}
            sx={{
              backgroundColor: "#FFF0E2",
              color: "#E85D04",
              fontWeight: 800,
              borderRadius: 2,
            }}
          />
        </Box>

        {/* Reviews Table */}
        <Box
          sx={{
            backgroundColor: "#fff",
            borderRadius: 2.5,
            p: { xs: 1, sm: 1.5 },
            border: "1px solid #F3E1D1",
            boxShadow: "0 5px 20px rgba(89, 53, 31, 0.05)",
          }}
        >
          {isLoading ? (
            <Box sx={{ py: 8, textAlign: "center" }}>
              <CircularProgress sx={{ color: "#E85D04" }} />
              <Typography sx={{ color: "#8B6B58", mt: 2 }}>
                Loading reviews...
              </Typography>
            </Box>
          ) : (
            <MaterialReactTable table={reviewTable} />
          )}
        </Box>
      </Box>
    </Box>
  );
};

export default Reviews;
