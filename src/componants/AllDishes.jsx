import React, { useEffect, useState } from "react";

import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Stack,
  TextField,
  Typography,
  Divider,
  CircularProgress,
} from "@mui/material";

import {
  Edit,
  Delete,
  Fastfood,
  Restaurant,
  CurrencyRupee,
} from "@mui/icons-material";

import API from "../API";
import { useAlert } from "../custom/CustomAlert";
import getImageUrl from "../utils/getImageUrl";

const AllDishes = () => {
  const [allDishes, setallDishes] = useState([]);
  const [selectedCategory, setselectedCategory] = useState("All");
  const [isOpenDialog, setisOpenDialog] = useState(false);
  const [selectedDish, setselectedDish] = useState(null);
  const [newPrice, setnewPrice] = useState("");
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  const { showAlert } = useAlert();

  // Fetch all dishes
  useEffect(() => {
    const fetchDishes = async () => {
      try {
        setLoading(true);

        const result = await API.get("/api/fetchfood");

        setallDishes(result.data.data || []);
      } catch (error) {
        console.error("Error fetching dishes:", error);
        showAlert("Unable to fetch dishes", "error");
      } finally {
        setLoading(false);
      }
    };

    fetchDishes();
  }, []);

  // Filter dishes according to category
  const filterDishes =
    selectedCategory === "All"
      ? allDishes
      : allDishes.filter(
          (dish) => dish.category === selectedCategory
        );

  // Open update dialog
  const openDialog = (dish) => {
    setselectedDish(dish);
    setnewPrice(String(dish.price));
    setisOpenDialog(true);
  };

  // Close update dialog
  const closeDialog = () => {
    setselectedDish(null);
    setnewPrice("");
    setisOpenDialog(false);
  };

  // Update dish price
  const updateDishreq = async () => {
    if (!selectedDish || newPrice === "" || Number(newPrice) < 0) {
      showAlert("Please enter a valid price", "error");
      return;
    }

    try {
      setUpdating(true);

      await API.put("/api/updatefood", {
        price: Number(newPrice),
        foodId: selectedDish._id,
      });

      // Update local dish list
      setallDishes((previousDishes) =>
        previousDishes.map((dish) =>
          dish._id === selectedDish._id
            ? { ...dish, price: Number(newPrice) }
            : dish
        )
      );

      closeDialog();
      showAlert("Dish Updated Successfully", "success");
    } catch (error) {
      console.error("Error updating dish:", error);
      showAlert(
        error.response?.data?.message || "Unable to update dish",
        "error"
      );
    } finally {
      setUpdating(false);
    }
  };

  // Delete dish
  const deleteDishreq = async (dishId) => {
    try {
      await API.delete("/api/deletefood", {
        data: { foodId: dishId },
      });

      // Remove deleted dish from the UI
      setallDishes((previousDishes) =>
        previousDishes.filter((dish) => dish._id !== dishId)
      );

      if (selectedDish?._id === dishId) {
        closeDialog();
      }

      showAlert("Dish Deleted Successfully", "success");
    } catch (error) {
      console.error("Error deleting dish:", error);
      showAlert(
        error.response?.data?.message || "Unable to delete dish",
        "error"
      );
    }
  };

  // Category chip styling
  const chipStyle = (category) => ({
    px: 1,
    py: 2.3,
    borderRadius: 2.5,
    fontSize: 13,
    fontWeight: 700,
    cursor: "pointer",
    border: "1px solid",
    borderColor:
      selectedCategory === category ? "#E85D04" : "#E8CBB3",
    color:
      selectedCategory === category ? "#fff" : "#59351F",
    backgroundColor:
      selectedCategory === category ? "#E85D04" : "#fff",
    transition: "all 0.25s ease",
    "&:hover": {
      backgroundColor:
        selectedCategory === category ? "#D62828" : "#FFF0E2",
      borderColor: "#E85D04",
    },
  });

  const categories = [
    { label: "All", value: "All" },
    { label: "Appetizer", value: "appetizer" },
    { label: "Dessert", value: "dessert" },
    { label: "Beverage", value: "beverage" },
    { label: "Main Course", value: "main-course" },
  ];

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#FFF8F0",
        pt: { xs: 4, md: 5 },
        pb: 7,
        px: { xs: 2, sm: 3, md: 5 },
      }}
    >
      <Box sx={{ maxWidth: 1400, mx: "auto" }}>
        {/* Page Heading */}
        <Box sx={{ textAlign: "center", mb: 4 }}>
          <Box
            sx={{
              width: 65,
              height: 65,
              borderRadius: "50%",
              backgroundColor: "#FFF0E2",
              color: "#E85D04",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              mx: "auto",
              mb: 1.5,
            }}
          >
            <Fastfood sx={{ fontSize: 35 }} />
          </Box>

          <Typography
            variant="h4"
            sx={{
              color: "#59351F",
              fontWeight: 800,
              fontFamily: "Poppins, sans-serif",
            }}
          >
            All Dishes
          </Typography>

          <Typography
            variant="body2"
            sx={{
              color: "#8B6B58",
              mt: 1,
            }}
          >
            Manage your FoodKart menu, update prices and remove dishes.
          </Typography>
        </Box>

        {/* Dish Count */}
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
          <Typography
            variant="h6"
            sx={{
              color: "#59351F",
              fontWeight: 800,
            }}
          >
            Available Dishes
          </Typography>

          <Chip
            icon={<Restaurant sx={{ color: "#E85D04 !important" }} />}
            label={`${allDishes.length} Dishes`}
            sx={{
              backgroundColor: "#FFF0E2",
              color: "#E85D04",
              fontWeight: 700,
              borderRadius: 2,
            }}
          />
        </Box>

        {/* Category Filters */}
        <Box
          sx={{
            backgroundColor: "#fff",
            border: "1px solid #F3E1D1",
            borderRadius: 3,
            p: { xs: 2, sm: 2.5 },
            mb: 4,
            boxShadow: "0 4px 15px rgba(89, 53, 31, 0.05)",
          }}
        >
          <Typography
            variant="subtitle2"
            sx={{
              color: "#59351F",
              fontWeight: 700,
              mb: 1.5,
            }}
          >
            Filter By Category
          </Typography>

          <Stack
            direction="row"
            spacing={1.2}
            useFlexGap
            flexWrap="wrap"
          >
            {categories.map((category) => (
              <Chip
                key={category.value}
                label={category.label}
                onClick={() =>
                  setselectedCategory(category.value)
                }
                variant={
                  selectedCategory === category.value
                    ? "filled"
                    : "outlined"
                }
                sx={chipStyle(category.value)}
              />
            ))}
          </Stack>
        </Box>

        {/* Loading */}
        {loading ? (
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              py: 8,
            }}
          >
            <CircularProgress sx={{ color: "#E85D04" }} />
          </Box>
        ) : filterDishes.length === 0 ? (
          /* Empty State */
          <Box
            sx={{
              backgroundColor: "#fff",
              border: "1px solid #F3E1D1",
              borderRadius: 4,
              textAlign: "center",
              py: 7,
              px: 2,
            }}
          >
            <Fastfood
              sx={{
                fontSize: 55,
                color: "#E8CBB3",
                mb: 1,
              }}
            />

            <Typography
              variant="h6"
              sx={{
                color: "#59351F",
                fontWeight: 800,
              }}
            >
              No Dishes Found
            </Typography>

            <Typography
              variant="body2"
              sx={{ color: "#8B6B58", mt: 1 }}
            >
              There are no dishes available in this category.
            </Typography>
          </Box>
        ) : (
          /* Dish Cards */
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, 1fr)",
                md: "repeat(3, 1fr)",
                lg: "repeat(4, 1fr)",
              },
              gap: 3,
            }}
          >
            {filterDishes.map((dish) => (
              <Card
                key={dish._id}
                elevation={0}
                sx={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  borderRadius: 3,
                  overflow: "hidden",
                  backgroundColor: "#fff",
                  border: "1px solid #F3E1D1",
                  boxShadow: "0 5px 18px rgba(89, 53, 31, 0.07)",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    transform: "translateY(-6px)",
                    boxShadow:
                      "0 12px 28px rgba(89, 53, 31, 0.14)",
                  },
                }}
              >
                {/* Dish Image */}
                <Box
                  sx={{
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  <CardMedia
                    component="img"
                    image={getImageUrl(dish.image)}
                    alt={dish.foodname}
                    sx={{
                      height: 205,
                      width: "100%",
                      objectFit: "cover",
                      transition: "transform 0.4s ease",
                      "&:hover": {
                        transform: "scale(1.06)",
                      },
                    }}
                  />

                  <Chip
                    label={dish.category}
                    size="small"
                    sx={{
                      position: "absolute",
                      top: 12,
                      left: 12,
                      backgroundColor: "#FFF0E2",
                      color: "#E85D04",
                      fontWeight: 800,
                      textTransform: "capitalize",
                      borderRadius: 1.5,
                    }}
                  />
                </Box>

                {/* Dish Information */}
                <CardContent
                  sx={{
                    p: 2.2,
                    flexGrow: 1,
                  }}
                >
                  <Typography
                    variant="h6"
                    sx={{
                      color: "#59351F",
                      fontWeight: 800,
                      fontSize: 18,
                      mb: 1,
                    }}
                  >
                    {dish.foodname}
                  </Typography>

                  <Typography
                    variant="body2"
                    sx={{
                      color: "#8B6B58",
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                      minHeight: 40,
                      mb: 2,
                    }}
                  >
                    {dish.description || "Delicious food made with fresh ingredients."}
                  </Typography>

                  <Divider sx={{ borderColor: "#F3E1D1", mb: 1.5 }} />

                  <Stack
                    direction="row"
                    alignItems="center"
                    spacing={0.5}
                  >
                    <CurrencyRupee
                      sx={{
                        color: "#E85D04",
                        fontSize: 21,
                      }}
                    />

                    <Typography
                      variant="h6"
                      sx={{
                        color: "#E85D04",
                        fontWeight: 800,
                      }}
                    >
                      {dish.price}
                    </Typography>
                  </Stack>
                </CardContent>

                {/* Card Actions */}
                <CardActions
                  sx={{
                    px: 2,
                    pb: 2,
                    pt: 0,
                    gap: 1,
                  }}
                >
                  <Button
                    fullWidth
                    variant="contained"
                    startIcon={<Edit />}
                    onClick={() => openDialog(dish)}
                    sx={{
                      py: 1,
                      borderRadius: 2,
                      fontSize: 13,
                      fontWeight: 700,
                      textTransform: "capitalize",
                      background:
                        "linear-gradient(135deg, #E85D04, #D62828)",
                      boxShadow: "none",
                      "&:hover": {
                        background:
                          "linear-gradient(135deg, #D62828, #A4161A)",
                      },
                    }}
                  >
                    Update
                  </Button>

                  <Button
                    fullWidth
                    variant="outlined"
                    color="error"
                    startIcon={<Delete />}
                    onClick={() => deleteDishreq(dish._id)}
                    sx={{
                      py: 1,
                      borderRadius: 2,
                      fontSize: 13,
                      fontWeight: 700,
                      textTransform: "capitalize",
                      borderColor: "#D62828",
                      color: "#D62828",
                      "&:hover": {
                        backgroundColor: "#FFF0E2",
                        borderColor: "#A4161A",
                      },
                    }}
                  >
                    Delete
                  </Button>
                </CardActions>
              </Card>
            ))}
          </Box>
        )}
      </Box>

      {/* Update Dish Dialog */}
      <Dialog
        open={isOpenDialog}
        onClose={closeDialog}
        fullWidth
        maxWidth="xs"
        PaperProps={{
          sx: {
            borderRadius: 3,
            p: 1,
            backgroundColor: "#fff",
            border: "1px solid #F3E1D1",
          },
        }}
      >
        <DialogTitle
          sx={{
            color: "#59351F",
            fontWeight: 800,
            fontFamily: "Poppins, sans-serif",
            pb: 1,
          }}
        >
          Update Food Details
        </DialogTitle>

        <Divider sx={{ borderColor: "#F3E1D1" }} />

        <DialogContent sx={{ pt: 2.5 }}>
          <Box
            sx={{
              backgroundColor: "#FFF8F0",
              p: 2,
              borderRadius: 2,
              mb: 3,
            }}
          >
            <Typography
              variant="h6"
              sx={{
                color: "#59351F",
                fontWeight: 800,
              }}
            >
              {selectedDish?.foodname}
            </Typography>

            <DialogContentText
              sx={{
                color: "#8B6B58",
                mt: 0.5,
                fontSize: 14,
              }}
            >
              {selectedDish?.description}
            </DialogContentText>

            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="center"
              mt={2}
            >
              <Typography
                variant="body2"
                sx={{ color: "#8B6B58" }}
              >
                Current Price
              </Typography>

              <Typography
                variant="h6"
                sx={{
                  color: "#E85D04",
                  fontWeight: 800,
                }}
              >
                ₹{selectedDish?.price}
              </Typography>
            </Stack>

            <Chip
              size="small"
              label={selectedDish?.category}
              sx={{
                mt: 1.5,
                backgroundColor: "#FFF0E2",
                color: "#E85D04",
                fontWeight: 700,
                textTransform: "capitalize",
              }}
            />
          </Box>

          <Typography
            variant="subtitle2"
            sx={{
              color: "#59351F",
              fontWeight: 700,
              mb: 1,
            }}
          >
            Enter New Price
          </Typography>

          <TextField
            type="number"
            name="price"
            placeholder="Enter new price"
            variant="outlined"
            fullWidth
            size="small"
            value={newPrice}
            onChange={(e) => setnewPrice(e.target.value)}
            inputProps={{ min: 0, step: "0.01" }}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: 2,
                "&.Mui-focused fieldset": {
                  borderColor: "#E85D04",
                },
              },
            }}
          />
        </DialogContent>

        <DialogActions sx={{ px: 2.5, pb: 2.5, gap: 1 }}>
          <Button
            variant="outlined"
            onClick={closeDialog}
            sx={{
              px: 3,
              borderRadius: 2,
              color: "#8B6B58",
              borderColor: "#E8CBB3",
              fontWeight: 700,
              textTransform: "capitalize",
            }}
          >
            Close
          </Button>

          <Button
            variant="contained"
            onClick={updateDishreq}
            disabled={
              updating ||
              newPrice === "" ||
              Number(newPrice) < 0
            }
            sx={{
              px: 3,
              borderRadius: 2,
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
            {updating ? "Updating..." : "Update Price"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default AllDishes;
