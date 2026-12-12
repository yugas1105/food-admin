
import React, { useState } from "react";

import {
  Box,
  Button,
  FormControl,
  FormControlLabel,
  FormLabel,
  Radio,
  RadioGroup,
  TextField,
  Typography,
  Card,
  Divider,
  Stack,
  CircularProgress,
} from "@mui/material";

import {
  Fastfood,
  CloudUpload,
  Restaurant,
  CurrencyRupee,
  Image,
} from "@mui/icons-material";

import API from "../API";
import { useAlert } from "../custom/CustomAlert";

const AddDish = () => {
  const [selectedImage, setselectedImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const { showAlert } = useAlert();

  // Submit Dish Data
  const submitDishData = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    try {
      setLoading(true);

      const result = await API.post(
        "/api/createfood",
        formData
      );

      console.log("Food Added:", result.data);

      showAlert("Food Saved Successfully", "success");

      e.target.reset();
      setselectedImage(null);

    } catch (error) {
      console.error(
        "Food Upload Error:",
        error.response?.data || error.message
      );

      showAlert("Failed to save food", "error");

    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#FFF8F0",
        py: { xs: 4, md: 5 },
        px: { xs: 2, sm: 3 },
      }}
    >
      <Box
        sx={{
          maxWidth: 850,
          mx: "auto",
        }}
      >
        {/* Page Heading */}
        <Box
          sx={{
            textAlign: "center",
            mb: 4,
          }}
        >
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
            <Restaurant sx={{ fontSize: 35 }} />
          </Box>

          <Typography
            variant="h4"
            sx={{
              fontWeight: 800,
              color: "#59351F",
              fontFamily: "Poppins, sans-serif",
            }}
          >
            Add New Dish
          </Typography>

          <Typography
            variant="body2"
            sx={{
              color: "#8B6B58",
              mt: 1,
            }}
          >
            Add delicious dishes to your FoodKart menu.
          </Typography>
        </Box>

        {/* Add Dish Form Card */}
        <Card
          elevation={0}
          sx={{
            borderRadius: 4,
            backgroundColor: "#fff",
            border: "1px solid #F3E1D1",
            boxShadow: "0 6px 25px rgba(89, 53, 31, 0.08)",
            overflow: "hidden",
          }}
        >
          {/* Card Header */}
          <Box
            sx={{
              background:
                "linear-gradient(135deg, #59351F, #7A321C, #3D2314)",
              p: { xs: 2.5, sm: 3 },
              display: "flex",
              alignItems: "center",
              gap: 2,
            }}
          >
            <Box
              sx={{
                width: 48,
                height: 48,
                borderRadius: 2,
                backgroundColor: "rgba(255,255,255,0.15)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Fastfood sx={{ color: "#FFBA08", fontSize: 28 }} />
            </Box>

            <Box>
              <Typography
                variant="h6"
                sx={{
                  color: "#fff",
                  fontWeight: 800,
                }}
              >
                Dish Information
              </Typography>

              <Typography
                variant="caption"
                sx={{ color: "#F5DCCB" }}
              >
                Enter the details of your new dish
              </Typography>
            </Box>
          </Box>

          {/* Form */}
          <Box
            component="form"
            onSubmit={submitDishData}
            encType="multipart/form-data"
            sx={{
              p: { xs: 2.5, sm: 4 },
              display: "flex",
              flexDirection: "column",
              gap: 2.5,
            }}
          >
            {/* Dish Name and Price */}
            <Box>
              <Typography
                variant="subtitle1"
                sx={{
                  fontWeight: 800,
                  color: "#59351F",
                  mb: 1.5,
                }}
              >
                Basic Details
              </Typography>

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: {
                    xs: "1fr",
                    sm: "1fr 1fr",
                  },
                  gap: 2,
                }}
              >
                <TextField
                  fullWidth
                  required
                  size="medium"
                  type="text"
                  name="foodname"
                  label="Dish Name"
                  placeholder="Enter dish name"
                  variant="outlined"
                  sx={inputStyle}
                />

                <TextField
                  fullWidth
                  required
                  size="medium"
                  type="number"
                  name="price"
                  label="Price (₹)"
                  placeholder="Enter price"
                  variant="outlined"
                  inputProps={{ min: 0, step: "0.01" }}
                  sx={inputStyle}
                />
              </Box>
            </Box>

            {/* Description */}
            <Box>
              <Typography
                variant="subtitle1"
                sx={{
                  fontWeight: 800,
                  color: "#59351F",
                  mb: 1.5,
                }}
              >
                Dish Description
              </Typography>

              <TextField
                fullWidth
                required
                multiline
                rows={3}
                name="description"
                label="Description"
                placeholder="Describe your delicious dish..."
                variant="outlined"
                sx={inputStyle}
              />
            </Box>

            <Divider sx={{ borderColor: "#F3E1D1" }} />

            {/* Category Selection */}
            <FormControl required>
              <FormLabel
                sx={{
                  fontSize: 16,
                  fontWeight: 800,
                  color: "#59351F",
                  mb: 1,
                  "&.Mui-focused": {
                    color: "#59351F",
                  },
                }}
              >
                Select Dish Category
              </FormLabel>

              <RadioGroup
                row
                name="category"
                defaultValue="beverage"
                sx={{
                  display: "grid",
                  gridTemplateColumns: {
                    xs: "1fr 1fr",
                    sm: "repeat(4, 1fr)",
                  },
                  gap: 1,
                }}
              >
                {[
                  { label: "Appetizer", value: "appetizer" },
                  { label: "Beverage", value: "beverage" },
                  { label: "Main Course", value: "main-course" },
                  { label: "Dessert", value: "dessert" },
                ].map((category) => (
                  <FormControlLabel
                    key={category.value}
                    label={category.label}
                    value={category.value}
                    control={
                      <Radio
                        sx={{
                          color: "#D9B9A0",
                          "&.Mui-checked": {
                            color: "#E85D04",
                          },
                        }}
                      />
                    }
                    sx={{
                      m: 0,
                      px: 1,
                      py: 0.5,
                      border: "1px solid #F3E1D1",
                      borderRadius: 2,
                      backgroundColor: "#FFF8F0",
                      "& .MuiFormControlLabel-label": {
                        fontSize: 13,
                        fontWeight: 600,
                        color: "#59351F",
                      },
                    }}
                  />
                ))}
              </RadioGroup>
            </FormControl>

            <Divider sx={{ borderColor: "#F3E1D1" }} />

            {/* Image Upload */}
            <Box>
              <Typography
                variant="subtitle1"
                sx={{
                  fontWeight: 800,
                  color: "#59351F",
                  mb: 1.5,
                }}
              >
                Dish Image
              </Typography>

              <Button
                component="label"
                variant="outlined"
                startIcon={<CloudUpload />}
                fullWidth
                sx={{
                  minHeight: 65,
                  borderRadius: 2,
                  borderStyle: "dashed",
                  borderWidth: 2,
                  borderColor: "#E8CBB3",
                  color: "#E85D04",
                  backgroundColor: "#FFF8F0",
                  fontWeight: 700,
                  textTransform: "none",
                  "&:hover": {
                    borderColor: "#E85D04",
                    backgroundColor: "#FFF0E2",
                    borderWidth: 2,
                  },
                }}
              >
                {selectedImage
                  ? selectedImage.name
                  : "Click to Upload Dish Image"}

                <input
                  hidden
                  type="file"
                  accept="image/*"
                  name="foodimage"
                  onChange={(e) =>
                    setselectedImage(e.target.files?.[0] || null)
                  }
                  required
                />
              </Button>

              {/* Selected Image Preview */}
              {selectedImage && (
                <Box
                  sx={{
                    mt: 2,
                    p: 1.5,
                    backgroundColor: "#FFF8F0",
                    border: "1px solid #F3E1D1",
                    borderRadius: 2,
                    display: "flex",
                    alignItems: "center",
                    gap: 2,
                  }}
                >
                  <Box
                    component="img"
                    src={URL.createObjectURL(selectedImage)}
                    alt="Selected dish"
                    sx={{
                      width: 75,
                      height: 75,
                      borderRadius: 2,
                      objectFit: "cover",
                    }}
                  />

                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Typography
                      variant="body2"
                      sx={{
                        color: "#59351F",
                        fontWeight: 700,
                        overflowWrap: "anywhere",
                      }}
                    >
                      {selectedImage.name}
                    </Typography>

                    <Typography
                      variant="caption"
                      sx={{ color: "#8B6B58" }}
                    >
                      Image selected successfully
                    </Typography>
                  </Box>

                  <Button
                    size="small"
                    color="error"
                    onClick={() => setselectedImage(null)}
                    sx={{ textTransform: "capitalize" }}
                  >
                    Remove
                  </Button>
                </Box>
              )}
            </Box>

            {/* Submit Button */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                mt: 1,
              }}
            >
              <Button
                type="submit"
                variant="contained"
                disabled={loading}
                startIcon={
                  loading ? (
                    <CircularProgress size={18} color="inherit" />
                  ) : (
                    <CloudUpload />
                  )
                }
                sx={{
                  width: { xs: "100%", sm: 220 },
                  height: 48,
                  borderRadius: 2.5,
                  fontSize: 15,
                  fontWeight: 800,
                  background:
                    "linear-gradient(135deg, #E85D04, #D62828)",
                  color: "#fff",
                  textTransform: "capitalize",
                  boxShadow: "0 5px 14px rgba(232, 93, 4, 0.25)",
                  "&:hover": {
                    background:
                      "linear-gradient(135deg, #D62828, #A4161A)",
                    boxShadow: "0 7px 18px rgba(89, 53, 31, 0.2)",
                  },
                  "&.Mui-disabled": {
                    color: "#fff",
                    opacity: 0.7,
                  },
                }}
              >
                {loading ? "Adding Dish..." : "Add Dish"}
              </Button>
            </Box>
          </Box>
        </Card>

        <Typography
          variant="caption"
          sx={{
            display: "block",
            textAlign: "center",
            color: "#A18470",
            mt: 2.5,
          }}
        >
          FoodKart Admin Dashboard
        </Typography>
      </Box>
    </Box>
  );
};

// Common input styling
const inputStyle = {
  "& .MuiOutlinedInput-root": {
    borderRadius: 2,
    backgroundColor: "#fff",
    "& fieldset": {
      borderColor: "#E8CBB3",
    },
    "&:hover fieldset": {
      borderColor: "#E85D04",
    },
    "&.Mui-focused fieldset": {
      borderColor: "#E85D04",
    },
  },
  "& .MuiInputLabel-root.Mui-focused": {
    color: "#E85D04",
  },
};

export default AddDish;
