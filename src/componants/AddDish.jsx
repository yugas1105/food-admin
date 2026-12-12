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

      const result = await API.post("/api/createfood", formData);

      console.log("Food Added:", result.data);

      showAlert("Food Saved Successfully", "success");

      e.target.reset();
      setselectedImage(null);
    } catch (error) {
      console.error(
        "Food Upload Error:",
        error.response?.data || error.message,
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
        mt:6,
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
    width: "100%",
    maxWidth: 850,
    mx: "auto",
    borderRadius: 3,
    backgroundColor: "#fff",
    border: "1px solid #F3E1D1",
    boxShadow: "0 5px 20px rgba(89, 53, 31, 0.07)",
  }}
>
  <Box
    component="form"
    onSubmit={submitDishData}
    encType="multipart/form-data"
    sx={{
      p: { xs: 2, sm: 2.5, md: 3 },
      display: "flex",
      flexDirection: "column",
      gap: 1.8,
    }}
  >
    {/* Heading */}
    <Box sx={{ mb: 0.5 }}>
      <Typography
        variant="h6"
        sx={{ fontWeight: 800, color: "#59351F" }}
      >
        Dish Information
      </Typography>
      <Typography variant="caption" sx={{ color: "#8B6B58" }}>
        Enter the details to add a new dish to your menu.
      </Typography>
    </Box>

    {/* Name and Price */}
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", sm: "1.5fr 1fr" },
        gap: 1.5,
      }}
    >
      <TextField
        fullWidth
        required
        size="small"
        name="foodname"
        label="Dish Name"
        placeholder="Enter dish name"
        sx={inputStyle}
      />

      <TextField
        fullWidth
        required
        size="small"
        type="number"
        name="price"
        label="Price (₹)"
        placeholder="Enter price"
        inputProps={{ min: 0, step: "0.01" }}
        sx={inputStyle}
      />
    </Box>

    {/* Description */}
    <TextField
      fullWidth
      required
      size="small"
      multiline
      rows={2}
      name="description"
      label="Description"
      placeholder="Enter dish description"
      sx={inputStyle}
    />

    {/* Category */}
    <FormControl required>
      <FormLabel
        sx={{
          color: "#59351F",
          fontWeight: 700,
          fontSize: 14,
          mb: 0.5,
          "&.Mui-focused": { color: "#59351F" },
        }}
      >
        Select Category
      </FormLabel>

      <RadioGroup
        row
        name="category"
        defaultValue="beverage"
        sx={{
          display: "flex",
          flexWrap: "wrap",
          columnGap: { xs: 1, sm: 2 },
          rowGap: 0,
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
            value={category.value}
            label={category.label}
            control={
              <Radio
                size="small"
                sx={{
                  color: "#D9B9A0",
                  "&.Mui-checked": { color: "#E85D04" },
                }}
              />
            }
            sx={{
              mr: 0,
              "& .MuiFormControlLabel-label": {
                fontSize: 13,
                color: "#59351F",
                fontWeight: 600,
              },
            }}
          />
        ))}
      </RadioGroup>
    </FormControl>

    {/* Image and Preview */}
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
        alignItems: "center",
        gap: 1.5,
      }}
    >
      <Box>
        <Typography
          sx={{
            fontSize: 13,
            fontWeight: 700,
            color: "#59351F",
            mb: 0.7,
          }}
        >
          Dish Image
        </Typography>

        <Button
          component="label"
          variant="outlined"
          fullWidth
          startIcon={<CloudUpload />}
          sx={{
            height: 42,
            borderRadius: 2,
            borderStyle: "dashed",
            borderColor: "#E8CBB3",
            color: "#E85D04",
            backgroundColor: "#FFF8F0",
            fontSize: 12,
            fontWeight: 700,
            textTransform: "none",
            "&:hover": {
              backgroundColor: "#FFF0E2",
              borderColor: "#E85D04",
            },
          }}
        >
          {selectedImage ? "Change Image" : "Choose Dish Image"}

          <input
            hidden
            required={!selectedImage}
            type="file"
            accept="image/*"
            name="foodimage"
            onChange={(e) =>
              setselectedImage(e.target.files?.[0] || null)
            }
          />
        </Button>
      </Box>

      {selectedImage ? (
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.2,
            p: 1,
            border: "1px solid #F3E1D1",
            borderRadius: 2,
            minWidth: 0,
          }}
        >
          <Box
            component="img"
            src={URL.createObjectURL(selectedImage)}
            alt="Dish preview"
            sx={{
              width: 48,
              height: 48,
              objectFit: "cover",
              borderRadius: 1.5,
            }}
          />

          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography
              variant="caption"
              sx={{
                color: "#59351F",
                fontWeight: 700,
                display: "block",
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {selectedImage.name}
            </Typography>
            <Typography variant="caption" sx={{ color: "#8B6B58" }}>
              Image selected
            </Typography>
          </Box>

          <Button
            size="small"
            color="error"
            onClick={() => setselectedImage(null)}
            sx={{ minWidth: "auto", fontSize: 11 }}
          >
            Remove
          </Button>
        </Box>
      ) : (
        <Box
          sx={{
            minHeight: 55,
            border: "1px dashed #E8CBB3",
            borderRadius: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#A18470",
            gap: 1,
          }}
        >
          <Image fontSize="small" />
          <Typography variant="caption">
            Image preview will appear here
          </Typography>
        </Box>
      )}
    </Box>

    {/* Submit */}
    <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 0.5 }}>
      <Button
        type="submit"
        variant="contained"
        disabled={loading}
        startIcon={
          loading ? (
            <CircularProgress size={17} color="inherit" />
          ) : (
            <CloudUpload />
          )
        }
        sx={{
          minWidth: 160,
          height: 42,
          borderRadius: 2,
          fontWeight: 800,
          textTransform: "capitalize",
          background: "linear-gradient(135deg, #E85D04, #D62828)",
          "&:hover": {
            background: "linear-gradient(135deg, #D62828, #A4161A)",
          },
          "&.Mui-disabled": {
            color: "#fff",
            opacity: 0.7,
          },
        }}
      >
        {loading ? "Adding..." : "Add Dish"}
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
