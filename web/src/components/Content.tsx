import { Box } from "@mantine/core";
import { Outlet } from "react-router";
import { ScrollRestoration } from "react-router-dom";

export default function Content() {
  return (
    <Box c="white">
      {/* <Button
        bg="#000000"
        style={{
          position: "fixed",
          right: 50,
          bottom: 50,
        }}
        onClick={() => {
          window.scrollTo({
            top: 0,
            behavior: "smooth",
          });
        }}>
        <IconArrowUp color="#FBB416" size={40} />
      </Button> */}
      <ScrollRestoration />
      <Outlet />
    </Box>
  );
}
