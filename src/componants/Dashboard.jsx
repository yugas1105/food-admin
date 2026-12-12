
import React, { useEffect, useState } from "react";

import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Stack,
  Chip,
  CircularProgress,
  Divider,
  LinearProgress,
} from "@mui/material";

import { BarChart } from "@mui/x-charts/BarChart";

import {
  CurrencyRupee,
  PeopleAlt,
  Fastfood,
  ShoppingBag,
  TrendingUp,
  Restaurant,
  LocalDining,
  Insights,
  Category,
} from "@mui/icons-material";

import API from "../API";

const ALL_CATEGORIES = [
  "appetizer",
  "main-course",
  "dessert",
  "beverage",
];

const Dashboard = () => {
  const [counterData, setcounterData] = useState({});
  const [totalRevenue, setTotalRevenue] = useState(0);
  const [chartData, setChartData] = useState([]);

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);

  // Fetch Dashboard Data
  useEffect(() => {
    const fetchDashboardData = async () => {
      setIsLoading(true);
      setError(false);

      try {
        const [counterRes, revenueRes, categoryRes] =
          await Promise.all([
            API.get("/api/fetchcounter"),
            API.get("/api/fetchrevenue"),
            API.get("/api/fetchcategoryforchart"),
          ]);

        setcounterData(counterRes.data?.data || {});

        setTotalRevenue(
          Number(
            revenueRes.data?.data?.[0]?.totalRevenue || 0
          )
        );

        const categoryMap = new Map(
          (categoryRes.data || []).map((item) => [
            item.category,
            Number(item.totalAmount) || 0,
          ])
        );

        const completeData = ALL_CATEGORIES.map((category) => ({
          category,
          totalAmount: categoryMap.get(category) || 0,
        }));

        setChartData(completeData);
      } catch (error) {
        console.error("Dashboard API Error:", error);
        setError(true);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  // Dashboard Calculations
  const totalCustomers =
    Number(counterData.customerCounter) || 0;

  const totalDishes =
    Number(counterData.foodCounter) || 0;

  const totalOrders =
    Number(counterData.orderCounter) || 0;

  const averageOrderValue =
    totalOrders > 0
      ? totalRevenue / totalOrders
      : 0;

  const totalCategoryAmount = chartData.reduce(
    (total, item) => total + item.totalAmount,
    0
  );

  const highestCategory = chartData.reduce(
    (highest, current) =>
      current.totalAmount > highest.totalAmount
        ? current
        : highest,
    { category: "N/A", totalAmount: 0 }
  );

  const formatCategory = (category) =>
    category
      .split("-")
      .map(
        (word) =>
          word.charAt(0).toUpperCase() + word.slice(1)
      )
      .join(" ");

  const formatCurrency = (value) =>
    `₹${Number(value || 0).toLocaleString("en-IN", {
      maximumFractionDigits: 2,
    })}`;

  // Summary Cards
  const summaryCards = [
    {
      title: "Total Revenue",
      value: formatCurrency(totalRevenue),
      subtitle: "Total revenue recorded",
      icon: <CurrencyRupee />,
      color: "#E85D04",
      background: "#FFF0E2",
    },
    {
      title: "Total Customers",
      value: totalCustomers,
      subtitle: "Registered customers",
      icon: <PeopleAlt />,
      color: "#7A321C",
      background: "#F8E9DD",
    },
    {
      title: "Total Dishes",
      value: totalDishes,
      subtitle: "Available food items",
      icon: <Fastfood />,
      color: "#D62828",
      background: "#FCE9E6",
    },
    {
      title: "Total Orders",
      value: totalOrders,
      subtitle: "Orders recorded",
      icon: <ShoppingBag />,
      color: "#B7791F",
      background: "#FFF4CC",
    },
  ];

  // Loading Screen
  if (isLoading) {
    return (
      <Box
        sx={{
          width: "100%",
          minHeight: "calc(100vh - 64px)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#FFF8F0",
        }}
      >
        <CircularProgress sx={{ color: "#E85D04" }} />

        <Typography
          sx={{
            mt: 2,
            color: "#8B6B58",
            fontWeight: 600,
          }}
        >
          Loading Dashboard...
        </Typography>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "calc(100vh - 64px)",
        boxSizing: "border-box",
        backgroundColor: "#FFF8F0",
        px: {
          xs: 2,
          sm: 2.5,
          md: 3,
          lg: 4,
        },
        py: {
          xs: 2,
          sm: 2.5,
          md: 3,
        },
      }}
    >
      <Box
        sx={{
          width: "100%",
          maxWidth: "none",
          mx: "auto",
        }}
      >
        {/* Dashboard Header */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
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
                fontWeight: 900,
                fontSize: {
                  xs: 24,
                  sm: 29,
                  md: 32,
                },
              }}
            >
              Dashboard Overview
            </Typography>

            <Typography
              variant="body2"
              sx={{
                color: "#8B6B58",
                mt: 0.5,
              }}
            >
              Welcome to your FoodKart administration panel.
              Here's your business summary.
            </Typography>
          </Box>

          <Chip
            icon={
              <Restaurant
                sx={{
                  color: "#E85D04 !important",
                }}
              />
            }
            label="FoodKart Admin"
            sx={{
              height: 40,
              px: 1,
              borderRadius: 2,
              backgroundColor: "#FFF0E2",
              color: "#59351F",
              fontWeight: 800,
              border: "1px solid #F3E1D1",
            }}
          />
        </Box>

        {/* Error Message */}
        {error && (
          <Box
            sx={{
              mb: 2.5,
              p: 2,
              borderRadius: 2,
              backgroundColor: "#FCE9E6",
              border: "1px solid #F3C6BE",
            }}
          >
            <Typography
              sx={{
                color: "#A4161A",
                fontWeight: 600,
              }}
            >
              Some dashboard information could not be loaded.
              Please check your API connection and refresh.
            </Typography>
          </Box>
        )}

        {/* Summary Cards */}
        <Grid
          container
          spacing={2}
          sx={{
            width: "100%",
            m: 0,
          }}
        >
          {summaryCards.map((card) => (
            <Grid
              item
              xs={12}
              sm={6}
              lg={3}
              key={card.title}
              sx={{
                display: "flex",
              }}
            >
              <Card
                elevation={0}
                sx={{
                  width: "100%",
                  minWidth: 0,
                  borderRadius: 3,
                  backgroundColor: "#fff",
                  border: "1px solid #F3E1D1",
                  boxShadow:
                    "0 5px 20px rgba(89,53,31,0.06)",
                  transition: "all 0.25s ease",
                  "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow:
                      "0 9px 25px rgba(89,53,31,0.12)",
                  },
                }}
              >
                <CardContent
                  sx={{
                    p: 2.5,
                    "&:last-child": {
                      pb: 2.5,
                    },
                  }}
                >
                  <Stack
                    direction="row"
                    alignItems="center"
                    justifyContent="space-between"
                    spacing={1}
                  >
                    <Box sx={{ minWidth: 0 }}>
                      <Typography
                        variant="body2"
                        sx={{
                          color: "#8B6B58",
                          fontWeight: 700,
                          mb: 1,
                        }}
                      >
                        {card.title}
                      </Typography>

                      <Typography
                        variant="h4"
                        sx={{
                          fontWeight: 900,
                          color: "#59351F",
                          fontSize: {
                            xs: 24,
                            sm: 27,
                            md: 29,
                          },
                          overflowWrap: "anywhere",
                        }}
                      >
                        {card.value}
                      </Typography>

                      <Typography
                        variant="caption"
                        sx={{
                          display: "block",
                          color: "#A18A79",
                          mt: 1,
                        }}
                      >
                        {card.subtitle}
                      </Typography>
                    </Box>

                    <Box
                      sx={{
                        width: 52,
                        height: 52,
                        minWidth: 52,
                        borderRadius: 2.5,
                        backgroundColor: card.background,
                        color: card.color,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      {React.cloneElement(card.icon, {
                        sx: { fontSize: 28 },
                      })}
                    </Box>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Analytics Section */}
        <Grid
          container
          spacing={2}
          sx={{
            width: "100%",
            m: 0,
            mt: 1,
            alignItems: "stretch",
          }}
        >
          {/* Category Chart */}
          <Grid
            item
            xs={12}
            lg={8}
            sx={{
              display: "flex",
              minWidth: 0,
            }}
          >
            <Card
              elevation={0}
              sx={{
                width: "100%",
                minWidth: 0,
                minHeight: 390,
                borderRadius: 3,
                backgroundColor: "#fff",
                border: "1px solid #F3E1D1",
                boxShadow:
                  "0 5px 20px rgba(89,53,31,0.05)",
              }}
            >
              <CardContent
                sx={{
                  p: { xs: 2, sm: 3 },
                  "&:last-child": {
                    pb: 3,
                  },
                }}
              >
                <Stack
                  direction="row"
                  alignItems="center"
                  spacing={1.5}
                  sx={{ mb: 1 }}
                >
                  <Box
                    sx={{
                      width: 42,
                      height: 42,
                      minWidth: 42,
                      borderRadius: 2,
                      backgroundColor: "#FFF0E2",
                      color: "#E85D04",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Insights />
                  </Box>

                  <Box>
                    <Typography
                      variant="h6"
                      sx={{
                        color: "#59351F",
                        fontWeight: 800,
                      }}
                    >
                      Category Analytics
                    </Typography>

                    <Typography
                      variant="caption"
                      sx={{ color: "#8B6B58" }}
                    >
                      Amount by food category
                    </Typography>
                  </Box>
                </Stack>

                <Box
                  sx={{
                    width: "100%",
                    minWidth: 0,
                    mt: 2,
                  }}
                >
                  <BarChart
                    xAxis={[
                      {
                        id: "category",
                        data: chartData.map((item) =>
                          formatCategory(item.category)
                        ),
                        scaleType: "band",
                        label: "Food Categories",
                        tickLabelStyle: {
                          fontSize: 12,
                          fill: "#59351F",
                        },
                      },
                    ]}
                    yAxis={[
                      {
                        label: "Amount (₹)",
                        tickLabelStyle: {
                          fontSize: 11,
                          fill: "#8B6B58",
                        },
                      },
                    ]}
                    series={[
                      {
                        data: chartData.map(
                          (item) => item.totalAmount
                        ),
                        label: "Category Amount",
                        color: "#E85D04",
                        valueFormatter: (value) =>
                          `₹${Number(value || 0).toLocaleString(
                            "en-IN"
                          )}`,
                      },
                    ]}
                    height={320}
                    margin={{
                      left: 65,
                      right: 20,
                      top: 25,
                      bottom: 55,
                    }}
                    grid={{
                      horizontal: true,
                    }}
                    borderRadius={8}
                    slotProps={{
                      legend: {
                        hidden: true,
                      },
                    }}
                    sx={{
                      width: "100%",
                      "& .MuiChartsAxis-line": {
                        stroke: "#E8D7C9",
                      },
                      "& .MuiChartsGrid-line": {
                        stroke: "#F3E1D1",
                        strokeDasharray: "4 4",
                      },
                    }}
                  />
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* Business Insights */}
          <Grid
            item
            xs={12}
            lg={4}
            sx={{
              display: "flex",
              minWidth: 0,
            }}
          >
            <Card
              elevation={0}
              sx={{
                width: "100%",
                minHeight: 390,
                borderRadius: 3,
                backgroundColor: "#fff",
                border: "1px solid #F3E1D1",
                boxShadow:
                  "0 5px 20px rgba(89,53,31,0.05)",
              }}
            >
              <CardContent
                sx={{
                  p: { xs: 2, sm: 3 },
                }}
              >
                <Stack
                  direction="row"
                  alignItems="center"
                  spacing={1.5}
                  sx={{ mb: 2.5 }}
                >
                  <Box
                    sx={{
                      width: 42,
                      height: 42,
                      minWidth: 42,
                      borderRadius: 2,
                      backgroundColor: "#FFF0E2",
                      color: "#E85D04",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <TrendingUp />
                  </Box>

                  <Box>
                    <Typography
                      variant="h6"
                      sx={{
                        color: "#59351F",
                        fontWeight: 800,
                      }}
                    >
                      Business Insights
                    </Typography>

                    <Typography
                      variant="caption"
                      sx={{ color: "#8B6B58" }}
                    >
                      Key performance indicators
                    </Typography>
                  </Box>
                </Stack>

                {/* Average Order Value */}
                <Box
                  sx={{
                    p: 2,
                    borderRadius: 2.5,
                    backgroundColor: "#FFF8F0",
                    mb: 2,
                    border: "1px solid #F3E1D1",
                  }}
                >
                  <Typography
                    variant="body2"
                    sx={{
                      color: "#8B6B58",
                      fontWeight: 600,
                    }}
                  >
                    Average Revenue Per Order
                  </Typography>

                  <Typography
                    variant="h4"
                    sx={{
                      color: "#E85D04",
                      fontWeight: 900,
                      mt: 0.5,
                    }}
                  >
                    {formatCurrency(averageOrderValue)}
                  </Typography>
                </Box>

                {/* Highest Category */}
                <Box
                  sx={{
                    p: 2,
                    borderRadius: 2.5,
                    backgroundColor: "#FFF8F0",
                    mb: 2,
                    border: "1px solid #F3E1D1",
                  }}
                >
                  <Typography
                    variant="body2"
                    sx={{
                      color: "#8B6B58",
                      fontWeight: 600,
                    }}
                  >
                    Highest Amount Category
                  </Typography>

                  <Typography
                    variant="h5"
                    sx={{
                      color: "#59351F",
                      fontWeight: 800,
                      mt: 0.5,
                    }}
                  >
                    {highestCategory.totalAmount > 0
                      ? formatCategory(highestCategory.category)
                      : "No Data"}
                  </Typography>

                  <Typography
                    variant="body2"
                    sx={{
                      color: "#E85D04",
                      fontWeight: 700,
                      mt: 0.5,
                    }}
                  >
                    {formatCurrency(
                      highestCategory.totalAmount
                    )}
                  </Typography>
                </Box>

                {/* Category Amount */}
                <Box
                  sx={{
                    p: 2,
                    borderRadius: 2.5,
                    backgroundColor: "#FFF8F0",
                    border: "1px solid #F3E1D1",
                  }}
                >
                  <Typography
                    variant="body2"
                    sx={{
                      color: "#8B6B58",
                      fontWeight: 600,
                    }}
                  >
                    Total Category Amount
                  </Typography>

                  <Typography
                    variant="h5"
                    sx={{
                      color: "#59351F",
                      fontWeight: 800,
                      mt: 0.5,
                    }}
                  >
                    {formatCurrency(totalCategoryAmount)}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Category Performance */}
        <Card
          elevation={0}
          sx={{
            mt: 2,
            width: "100%",
            borderRadius: 3,
            backgroundColor: "#fff",
            border: "1px solid #F3E1D1",
            boxShadow:
              "0 5px 20px rgba(89,53,31,0.05)",
          }}
        >
          <CardContent
            sx={{
              p: { xs: 2, sm: 3 },
              "&:last-child": {
                pb: 3,
              },
            }}
          >
            <Stack
              direction="row"
              alignItems="center"
              spacing={1.5}
              sx={{ mb: 2.5 }}
            >
              <Box
                sx={{
                  width: 42,
                  height: 42,
                  minWidth: 42,
                  borderRadius: 2,
                  backgroundColor: "#FFF0E2",
                  color: "#E85D04",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Category />
              </Box>

              <Box>
                <Typography
                  variant="h6"
                  sx={{
                    color: "#59351F",
                    fontWeight: 800,
                  }}
                >
                  Category Performance
                </Typography>

                <Typography
                  variant="caption"
                  sx={{ color: "#8B6B58" }}
                >
                  Amount distribution across all food categories
                </Typography>
              </Box>
            </Stack>

            <Grid container spacing={2}>
              {chartData.map((item) => {
                const percentage =
                  totalCategoryAmount > 0
                    ? (item.totalAmount /
                        totalCategoryAmount) *
                      100
                    : 0;

                return (
                  <Grid
                    item
                    xs={12}
                    sm={6}
                    md={3}
                    key={item.category}
                  >
                    <Box
                      sx={{
                        height: "100%",
                        boxSizing: "border-box",
                        p: 2,
                        borderRadius: 2.5,
                        border: "1px solid #F3E1D1",
                        backgroundColor: "#FFF8F0",
                        transition: "all 0.2s ease",
                        "&:hover": {
                          borderColor: "#E85D04",
                          transform: "translateY(-3px)",
                        },
                      }}
                    >
                      <Stack
                        direction="row"
                        alignItems="center"
                        spacing={1}
                      >
                        <LocalDining
                          sx={{
                            color: "#E85D04",
                            fontSize: 21,
                          }}
                        />

                        <Typography
                          sx={{
                            color: "#59351F",
                            fontWeight: 700,
                            fontSize: 14,
                          }}
                        >
                          {formatCategory(item.category)}
                        </Typography>
                      </Stack>

                      <Typography
                        variant="h5"
                        sx={{
                          color: "#59351F",
                          fontWeight: 900,
                          mt: 1.5,
                          mb: 1,
                        }}
                      >
                        {formatCurrency(item.totalAmount)}
                      </Typography>

                      <LinearProgress
                        variant="determinate"
                        value={percentage}
                        sx={{
                          height: 7,
                          borderRadius: 5,
                          backgroundColor: "#F3E1D1",
                          "& .MuiLinearProgress-bar": {
                            borderRadius: 5,
                            background:
                              "linear-gradient(90deg, #E85D04, #D62828)",
                          },
                        }}
                      />

                      <Typography
                        variant="caption"
                        sx={{
                          display: "block",
                          textAlign: "right",
                          color: "#8B6B58",
                          fontWeight: 700,
                          mt: 1,
                        }}
                      >
                        {percentage.toFixed(1)}% of total
                      </Typography>
                    </Box>
                  </Grid>
                );
              })}
            </Grid>
          </CardContent>
        </Card>

        {/* Bottom Business Summary */}
        <Box
          sx={{
            mt: 2,
            p: {
              xs: 2,
              sm: 2.5,
              md: 3,
            },
            borderRadius: 3,
            background:
              "linear-gradient(135deg, #59351F, #7A321C, #3D2314)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 2,
          }}
        >
          <Box>
            <Typography
              variant="h6"
              sx={{
                color: "#fff",
                fontWeight: 800,
              }}
            >
              FoodKart Business Summary
            </Typography>

            <Typography
              variant="body2"
              sx={{
                color: "#F5DCCB",
                mt: 0.5,
              }}
            >
              Keep track of your restaurant's performance.
            </Typography>
          </Box>

          <Stack
            direction="row"
            spacing={3}
            flexWrap="wrap"
            useFlexGap
          >
            {[
              {
                label: "Customers",
                value: totalCustomers,
              },
              {
                label: "Dishes",
                value: totalDishes,
              },
              {
                label: "Orders",
                value: totalOrders,
              },
            ].map((item, index) => (
              <React.Fragment key={item.label}>
                {index !== 0 && (
                  <Divider
                    orientation="vertical"
                    flexItem
                    sx={{
                      borderColor:
                        "rgba(255,255,255,0.2)",
                    }}
                  />
                )}

                <Box>
                  <Typography
                    variant="caption"
                    sx={{ color: "#FFD6B5" }}
                  >
                    {item.label}
                  </Typography>

                  <Typography
                    variant="h6"
                    sx={{
                      color: "#fff",
                      fontWeight: 800,
                    }}
                  >
                    {item.value}
                  </Typography>
                </Box>
              </React.Fragment>
            ))}
          </Stack>
        </Box>
      </Box>
    </Box>
  );
};

export default Dashboard;
