import React from "react";
import { useSelector } from "react-redux";
import { Typography, Box, Paper, Divider } from "@mui/material";
import { removeW, formatNumber } from "../utils/funcs";
import { svg2img } from "../utils/randomAvatar";

const TokenDetails = () => {
  const selectedToken = useSelector((state) => state.tokenReducer.selectedToken);

  if (!selectedToken) {
    return (
      <Box sx={{ padding: "20px", textAlign: "center", color: "white", marginTop: "50px" }}>
        <Typography variant="h6" className="font-header">
          Select a token to view details
        </Typography>
      </Box>
    );
  }

  const tokenImage = selectedToken.logo
    ? `https://assets.thetatoken.org/tokens/${selectedToken.logo}`
    : svg2img(selectedToken);

  const formatUsd = (val) => {
    if (!val) return "$0.00";
    return "$" + formatNumber(val * 1);
  };

  return (
    <Paper
      elevation={3}
      sx={{
        backgroundColor: "#202020",
        color: "white",
        padding: "20px",
        margin: "20px",
        borderRadius: "10px",
        border: "1px solid #333",
        height: "calc(100% - 40px)",
      }}
    >
      <Box display="flex" alignItems="center" marginBottom="20px">
        <img
          src={tokenImage}
          alt={selectedToken.symbol}
          style={{ width: "50px", height: "50px", borderRadius: selectedToken.logo ? "0" : "50%", marginRight: "15px" }}
        />
        <Box>
          <Typography variant="h5" className="font-header" fontWeight="bold">
            {selectedToken.name || removeW(selectedToken.symbol)}
          </Typography>
          <Typography variant="subtitle1" className="font-regular" color="gray">
            {removeW(selectedToken.symbol)}
          </Typography>
        </Box>
      </Box>

      <Divider sx={{ backgroundColor: "#444", marginBottom: "20px" }} />

      <Box display="flex" flexDirection="column" gap={2}>
        <Box display="flex" justifyContent="space-between">
          <Typography className="font-regular" color="gray">Price</Typography>
          <Typography className="font-header">{formatUsd(selectedToken.derivedUSD)}</Typography>
        </Box>
        
        <Box display="flex" justifyContent="space-between">
          <Typography className="font-regular" color="gray">Market Cap</Typography>
          <Typography className="font-header">{formatUsd(selectedToken.tradeVolumeUSD)}</Typography>
        </Box>

        <Box display="flex" justifyContent="space-between">
          <Typography className="font-regular" color="gray">Total Liquidity</Typography>
          <Typography className="font-header">{formatUsd(selectedToken.totalLiquidityUSD)}</Typography>
        </Box>

        <Box display="flex" justifyContent="space-between">
          <Typography className="font-regular" color="gray">Volume</Typography>
          <Typography className="font-header">{formatUsd(selectedToken.tradeVolume)}</Typography>
        </Box>
        
        {selectedToken.volume24HrsETH && selectedToken.tradeVolumeETH && (
          <Box display="flex" justifyContent="space-between">
            <Typography className="font-regular" color="gray">24h Change</Typography>
            <Typography className="font-header" color="#449782">
              +{(((selectedToken.volume24HrsETH * 1) / (selectedToken.tradeVolumeETH * 1)) * 100).toFixed(2)}%
            </Typography>
          </Box>
        )}
      </Box>
    </Paper>
  );
};

export default TokenDetails;
