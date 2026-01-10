import { Group, Stack } from "@mantine/core";
import { Link } from "react-router";
import Xd from "../src/components/Xd";

export default function Home() {
  return (
    <Stack align="center" h="100%" justify="center">
      <Group align="center">
        <Xd />

        <Link to="/login">Go to Login</Link>
      </Group>
    </Stack>
  );
}
