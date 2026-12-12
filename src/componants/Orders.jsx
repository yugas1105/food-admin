
import React, { useEffect, useState } from "react";

import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  FormControlLabel,
  FormLabel,
  Radio,
  RadioGroup,
  Tooltip,
  Typography,
  Chip,
  CircularProgress,
  Divider,
} from "@mui/material";

import {
  MaterialReactTable,
  useMaterialReactTable,
} from "material-react-table";

import {
  Upgrade,
  ShoppingBag,
  ReceiptLong,
} from "@mui/icons-material";

import { useAlert } from "../custom/CustomAlert";
import { PDFDownloadLink } from "@react-pdf/renderer";
import BillPDF from "../template/BillPDF";
import API from "../API";

const Orders = () => {
  const [allOrders, setallOrders] = useState([]);
  const { showAlert } = useAlert();

  const [isLoading, setisLoading] = useState(false);
  const [isUpdating, setisUpdating] = useState(false);
  const [isOpen, setisOpen] = useState(false);
  const [ordStatus, setordStatus] = useState("");
  const [ordId, setordId] = useState("");

  // Fetch Orders
  useEffect(() => {
    const fetchOrders = async () => {
      setisLoading(true);

      try {
        const result = await API.get("/api/fetchorder");
        setallOrders(result.data);
      } catch (error) {
        console.error("Error fetching orders:", error);
        showAlert("Unable to fetch orders", "error");
      } finally {
        setisLoading(false);
      }
    };

    fetchOrders();
  }, []);

  // Update Order Status
  const updateOrderStatus = async (orderId, status) => {
    if (!status) {
      showAlert("Please select an order status", "error");
      return;
    }

    try {
      setisUpdating(true);

      await API.put("/api/updateorder", {
        orderId,
        status,
      });

      setallOrders((previousOrders) =>
        previousOrders.map((order) =>
          order._id === orderId
            ? { ...order, status }
            : order
        )
      );

      showAlert("Order Status Updated Successfully", "success");

      setordId("");
      setordStatus("");
      setisOpen(false);
    } catch (error) {
      console.error("Error updating order:", error);
      showAlert("Unable to update order status", "error");
    } finally {
      setisUpdating(false);
    }
  };

  // Status Colors
  const getStatusStyle = (status) => {
    const styles = {
      Confirmed: {
        backgroundColor: "#E3F2FD",
        color: "#1565C0",
      },
      Preparing: {
        backgroundColor: "#FFF0E2",
        color: "#E85D04",
      },
      "Out-for-delivery": {
        backgroundColor: "#FFF4CC",
        color: "#946200",
      },
      Delivered: {
        backgroundColor: "#E5F5E9",
        color: "#218838",
      },
      Pending: {
        backgroundColor: "#F3E1D1",
        color: "#8B6B58",
      },
    };

    return styles[status] || {
      backgroundColor: "#F3E1D1",
      color: "#59351F",
    };
  };

  const columns = [
    {
      header: "Sr No.",
      accessorFn: (row, index) => index + 1,
      id: "rowNumber",
      size: 65,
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
      accessorKey: "createdAt",
      header: "Order Date",
      size: 120,
      Cell: ({ cell }) =>
        cell.getValue()
          ? new Date(cell.getValue()).toLocaleDateString()
          : "N/A",
    },
    {
      header: "Customer Name",
      accessorFn: (row) => row.customer?.name || "N/A",
      size: 160,
    },
    {
      accessorKey: "status",
      header: "Order Status",
      size: 155,
      Cell: ({ cell }) => (
        <Chip
          label={cell.getValue() || "Pending"}
          size="small"
          sx={{
            ...getStatusStyle(cell.getValue()),
            fontWeight: 700,
            borderRadius: 1.5,
            fontSize: 11,
          }}
        />
      ),
    },
    {
      accessorKey: "totalPrice",
      header: "Order Total",
      size: 120,
      Cell: ({ cell }) => (
        <Typography
          sx={{
            color: "#E85D04",
            fontWeight: 800,
          }}
        >
          ₹{cell.getValue()}
        </Typography>
      ),
    },
    {
      accessorFn: (row) => row,
      id: "actions",
      header: "Actions",
      size: 100,
      enableSorting: false,
      Cell: ({ cell }) => {
        const row = cell.getValue();

        return (
          <Tooltip title="Update Order Status">
            <Button
              size="small"
              variant="contained"
              onClick={() => {
                setordId(row._id);
                setordStatus(row.status || "");
                setisOpen(true);
              }}
              startIcon={<Upgrade />}
              sx={{
                background:
                  "linear-gradient(135deg, #E85D04, #D62828)",
                color: "#fff",
                fontSize: 11,
                fontWeight: 700,
                textTransform: "capitalize",
                borderRadius: 1.5,
                boxShadow: "none",
                "&:hover": {
                  background:
                    "linear-gradient(135deg, #D62828, #A4161A)",
                  boxShadow: "none",
                },
              }}
            >
              Update
            </Button>
          </Tooltip>
        );
      },
    },
    {
      accessorFn: (row) => row,
      id: "bills",
      header: "Invoice",
      size: 100,
      enableSorting: false,
      Cell: ({ cell }) => {
        const row = cell.getValue();

        return (
          <PDFDownloadLink
            fileName={`invoice_${row.customer?.name || "customer"}.pdf`}
            document={<BillPDF order={row} />}
          >
            {({ loading }) => (
              <Button
                size="small"
                variant="outlined"
                startIcon={<ReceiptLong />}
                disabled={loading}
                sx={{
                  borderColor: "#E85D04",
                  color: "#E85D04",
                  fontSize: 11,
                  fontWeight: 700,
                  textTransform: "capitalize",
                  borderRadius: 1.5,
                  "&:hover": {
                    backgroundColor: "#FFF0E2",
                    borderColor: "#D62828",
                  },
                }}
              >
                {loading ? "Generating..." : "Print"}
              </Button>
            )}
          </PDFDownloadLink>
        );
      },
    },
  ];

  const orderTable = useMaterialReactTable({
    columns,
    data: allOrders,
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
        py: 1,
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
        {/* Heading */}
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
              sx={{ color: "#59351F", fontWeight: 800 }}
            >
              Orders Management
            </Typography>

            <Typography
              variant="body2"
              sx={{ color: "#8B6B58", mt: 0.5 }}
            >
              View orders, manage delivery status and download invoices.
            </Typography>
          </Box>

          <Chip
            icon={<ShoppingBag sx={{ color: "#E85D04 !important" }} />}
            label={`${allOrders.length} Total Orders`}
            sx={{
              backgroundColor: "#FFF0E2",
              color: "#E85D04",
              fontWeight: 800,
              borderRadius: 2,
            }}
          />
        </Box>

        {/* Table */}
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
                Loading orders...
              </Typography>
            </Box>
          ) : (
            <MaterialReactTable table={orderTable} />
          )}
        </Box>
      </Box>

      {/* Update Status Dialog */}
      <Dialog
        open={isOpen}
        onClose={() => setisOpen(false)}
        fullWidth
        maxWidth="sm"
        PaperProps={{
          sx: {
            borderRadius: 3,
            border: "1px solid #F3E1D1",
          },
        }}
      >
        <DialogTitle
          sx={{
            background:
              "linear-gradient(135deg, #59351F, #7A321C)",
            color: "#fff",
            fontWeight: 800,
          }}
        >
          Update Order Status
        </DialogTitle>

        <DialogContent sx={{ pt: "24px !important" }}>
          <FormControl fullWidth>
            <FormLabel
              sx={{
                color: "#59351F",
                fontWeight: 700,
                mb: 1,
                "&.Mui-focused": { color: "#59351F" },
              }}
            >
              Select Order Status
            </FormLabel>

            <RadioGroup
              value={ordStatus}
              onChange={(e) => setordStatus(e.target.value)}
              sx={{ gap: 0.5 }}
            >
              {[
                "Confirmed",
                "Preparing",
                "Out-for-delivery",
                "Delivered",
              ].map((status) => (
                <FormControlLabel
                  key={status}
                  value={status}
                  control={
                    <Radio
                      sx={{
                        color: "#D9B9A0",
                        "&.Mui-checked": { color: "#E85D04" },
                      }}
                    />
                  }
                  label={
                    status === "Out-for-delivery"
                      ? "Dispatch"
                      : status
                  }
                  sx={{
                    border: "1px solid #F3E1D1",
                    borderRadius: 2,
                    px: 1,
                    m: 0,
                    "& .MuiFormControlLabel-label": {
                      color: "#59351F",
                      fontWeight: 600,
                      fontSize: 14,
                    },
                  }}
                />
              ))}
            </RadioGroup>
          </FormControl>
        </DialogContent>

        <Divider sx={{ borderColor: "#F3E1D1" }} />

        <DialogActions sx={{ p: 2.5 }}>
          <Button
            onClick={() => setisOpen(false)}
            sx={{
              color: "#8B6B58",
              fontWeight: 700,
              textTransform: "capitalize",
            }}
          >
            Cancel
          </Button>

          <Button
            variant="contained"
            disabled={!ordStatus || isUpdating}
            onClick={() => updateOrderStatus(ordId, ordStatus)}
            sx={{
              px: 3,
              fontWeight: 700,
              textTransform: "capitalize",
              background:
                "linear-gradient(135deg, #E85D04, #D62828)",
              "&:hover": {
                background:
                  "linear-gradient(135deg, #D62828, #A4161A)",
              },
            }}
          >
            {isUpdating ? "Updating..." : "Update Status"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Orders;
