
import React, { useEffect, useState } from "react";

import {
  Box,
  Typography,
  Chip,
  CircularProgress,
} from "@mui/material";

import { DataGrid } from "@mui/x-data-grid";

import {
  PeopleAlt,
  Person,
  Email,
  Phone,
  LocationOn,
} from "@mui/icons-material";

import API from "../API";

const Customers = () => {
  const [allCustomers, setallCustomers] = useState([]);
  const [isLoading, setisLoading] = useState(false);

  // Fetch Customers
  useEffect(() => {
    const fetchCustomers = async () => {
      setisLoading(true);

      try {
        console.log("Fetching customers...");

        const result = await API.get("/api/fetchcustomers");

        console.log("Status:", result.status);
        console.log("Response:", result.data);

        setallCustomers(result.data);
      } catch (error) {
        console.error("API ERROR:", error);
        console.error("Response:", error.response?.data);
        console.error("Status:", error.response?.status);
      } finally {
        setisLoading(false);
      }
    };

    fetchCustomers();
  }, []);

  const columns = [
    {
      field: "name",
      headerName: "Customer Name",
      minWidth: 180,
      flex: 1,
      editable: true,
      renderCell: (params) => (
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.2,
          }}
        >
          <Box
            sx={{
              width: 34,
              height: 34,
              minWidth: 34,
              borderRadius: "50%",
              backgroundColor: "#FFF0E2",
              color: "#E85D04",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Person sx={{ fontSize: 19 }} />
          </Box>

          <Typography
            sx={{
              color: "#59351F",
              fontWeight: 700,
              fontSize: 13,
            }}
          >
            {params.value || "N/A"}
          </Typography>
        </Box>
      ),
    },
    {
      field: "email",
      headerName: "Email Address",
      minWidth: 210,
      flex: 1.2,
      editable: true,
      renderCell: (params) => (
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            minWidth: 0,
          }}
        >
          <Email
            sx={{
              fontSize: 17,
              color: "#E85D04",
              flexShrink: 0,
            }}
          />

          <Typography
            sx={{
              fontSize: 13,
              color: "#8B6B58",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {params.value || "N/A"}
          </Typography>
        </Box>
      ),
    },
    {
      field: "Phone",
      headerName: "Mobile Number",
      minWidth: 150,
      flex: 0.8,
      editable: true,
      renderCell: (params) => (
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
          }}
        >
          <Phone
            sx={{
              fontSize: 17,
              color: "#E85D04",
            }}
          />

          <Typography
            sx={{
              fontSize: 13,
              color: "#59351F",
              fontWeight: 600,
            }}
          >
            {params.value || "N/A"}
          </Typography>
        </Box>
      ),
    },
    {
      field: "address",
      headerName: "Delivery Address",
      minWidth: 250,
      flex: 1.5,
      editable: true,
      sortable: false,
      renderCell: (params) => {
        const address = params.value;

        const fullAddress = [
          address?.street,
          address?.city,
          address?.postalCode,
        ]
          .filter(Boolean)
          .join(", ");

        return (
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              py: 1,
            }}
          >
            <LocationOn
              sx={{
                color: "#E85D04",
                fontSize: 19,
                flexShrink: 0,
              }}
            />

            <Typography
              variant="body2"
              sx={{
                color: "#8B6B58",
                fontSize: 12,
                whiteSpace: "normal",
                lineHeight: 1.5,
              }}
            >
              {fullAddress || "Address not available"}
            </Typography>
          </Box>
        );
      },
    },
  ];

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
              Customers
            </Typography>

            <Typography
              variant="body2"
              sx={{
                color: "#8B6B58",
                mt: 0.5,
              }}
            >
              View and manage your registered FoodKart customers.
            </Typography>
          </Box>

          <Chip
            icon={
              <PeopleAlt
                sx={{ color: "#E85D04 !important" }}
              />
            }
            label={`${allCustomers.length} Total Customers`}
            sx={{
              backgroundColor: "#FFF0E2",
              color: "#E85D04",
              fontWeight: 800,
              borderRadius: 2,
            }}
          />
        </Box>

        {/* Customers DataGrid */}
        <Box
          sx={{
            width: "100%",
            backgroundColor: "#fff",
            border: "1px solid #F3E1D1",
            borderRadius: 2.5,
            p: { xs: 1, sm: 2 },
            boxShadow: "0 5px 20px rgba(89, 53, 31, 0.05)",
          }}
        >
          {isLoading ? (
            <Box sx={{ py: 8, textAlign: "center" }}>
              <CircularProgress sx={{ color: "#E85D04" }} />

              <Typography sx={{ color: "#8B6B58", mt: 2 }}>
                Loading customers...
              </Typography>
            </Box>
          ) : (
            <Box
              sx={{
                width: "100%",
                height: "calc(100vh - 260px)",
                minHeight: 350,
              }}
            >
              <DataGrid
                getRowId={(row) => row._id}
                rows={allCustomers}
                columns={columns}
                loading={isLoading}
                rowHeight={62}
                columnHeaderHeight={48}
                hideFooter
                disableRowSelectionOnClick
                sx={{
                  border: "none",
                  color: "#59351F",
                  fontSize: 13,

                  "& .MuiDataGrid-columnHeaders": {
                    backgroundColor: "#59351F",
                    borderRadius: "8px 8px 0 0",
                    borderBottom: "none",
                  },

                  "& .MuiDataGrid-columnHeader": {
                    backgroundColor: "#59351F",
                    color: "#fff",
                  },

                  "& .MuiDataGrid-columnHeaderTitle": {
                    fontWeight: 800,
                    fontSize: 12,
                  },

                  "& .MuiDataGrid-columnSeparator": {
                    color: "#8B6B58",
                  },

                  "& .MuiDataGrid-cell": {
                    borderColor: "#F3E1D1",
                    whiteSpace: "normal",
                    lineHeight: "1.5",
                    display: "flex",
                    alignItems: "center",
                    outline: "none !important",
                  },

                  "& .MuiDataGrid-row": {
                    backgroundColor: "#fff",
                    transition: "background-color 0.2s ease",
                    "&:hover": {
                      backgroundColor: "#FFF8F0",
                    },
                  },

                  "& .MuiDataGrid-row.Mui-selected": {
                    backgroundColor: "#FFF0E2",
                    "&:hover": {
                      backgroundColor: "#FFF0E2",
                    },
                  },

                  "& .MuiDataGrid-virtualScroller": {
                    overflowX: "auto",
                  },

                  "& .MuiDataGrid-overlay": {
                    backgroundColor: "#fff",
                  },

                  "& .MuiDataGrid-footerContainer": {
                    borderColor: "#F3E1D1",
                  },

                  "& .MuiCheckbox-root.Mui-checked": {
                    color: "#E85D04",
                  },
                }}
              />
            </Box>
          )}
        </Box>
      </Box>
    </Box>
  );
};

export default Customers;
