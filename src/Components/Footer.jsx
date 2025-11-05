import React from "react";
import { Box, Typography, IconButton } from "@mui/material";
import { Facebook, Instagram, YouTube } from "@mui/icons-material";

function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: "#121212",
        color: "#ccc",
        textAlign: "center",
        py: 5,
        px: 2,
      }}
    >
   
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          gap: 4,
          mb: 3,
          flexWrap: "wrap",
          fontSize: "17px",
        }}
      >
        <a href="#" style={{textDecoration:'none',color:'white'}}>Product</a>
        <a href="#" style={{textDecoration:'none',color:'white'}}>Resources</a>
        <a href="#" style={{textDecoration:'none',color:'white'}}>Templates</a>
        <a href="#" style={{textDecoration:'none',color:'white'}}>Company</a>
      </Box>

   
      <Typography
        variant="h4"
        sx={{ fontWeight: "bold", color: "#fff", mb: 1,letterSpacing:'1px' }}
      >
        Resume Builder
      </Typography>
      <Typography sx={{ fontSize: "14px", mb: 2, letterSpacing:'1px' }}>
        Create, design, and optimize your professional resume with ease.
      </Typography>


      <Box sx={{ display: "flex", justifyContent: "center", gap: 2, mb: 3 }}>
        <IconButton href="#" target="_blank" sx={{ color: "#ccc", "&:hover": { color: "#3b5998" } }}>
          <Facebook />
        </IconButton>
        <IconButton href="#" target="_blank" sx={{ color: "#ccc", "&:hover": { color: "#E4405F" } }}>
          <Instagram />
        </IconButton>

       
        <IconButton
          href="#"
          target="_blank"
          sx={{
            "&:hover svg": { fill: "#fff" },
            transition: "0.3s",
          }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1200 1227"
            fill="#ccc"
            width="17"
            height="17"
          >
            <path d="M714.163 519.284L1160.89 0H1057.7L665.888 450.887L352.062 0H0L468.102 681.821L0 1226.9H103.197L515.742 749.218L847.938 1226.9H1200L714.163 519.284ZM567.06 686.745L521.964 622.354L139.623 80.0185H308.041L613.006 518.372L658.101 582.763L1057.93 1146.88H889.51L567.06 686.745Z" />
          </svg>
        </IconButton>

        <IconButton href="#" target="_blank" sx={{ color: "#ccc", "&:hover": { color: "#FF0000" } }}>
          <YouTube />
        </IconButton>
      </Box>

   
      <Box sx={{ width: "80%", margin: "auto", borderTop: "1px solid #333", mb: 2 }} />

   
      <Typography sx={{ fontSize: "13px", color: "#666" }}>
        © {new Date().getFullYear()} Resume Builder. All rights reserved.
      </Typography>
    </Box>
  );
}

export default Footer;
