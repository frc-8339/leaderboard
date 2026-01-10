import { Group, Stack } from "@mantine/core";
import LoginForm from "../src/components/LoginForm";

export default function Login() {
  return (
    <Stack align="center" h="100vh" justify="center">
      <Group align="center">
        <LoginForm />
      </Group>
    </Stack>
  );
}
