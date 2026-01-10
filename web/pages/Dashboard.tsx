import { Group, Image, Stack, Text } from "@mantine/core";
import { authClient } from "../src/lib/api/auth";

export default function Dashboard() {
  const session = authClient.useSession();

  if (session.isPending) {
    return (
      <Group align="center" h="100vh" justify="center">
        <Text size="xl">Loading...</Text>
      </Group>
    );
  }

  if (session.error || !session.data) {
    return (
      <Group align="center" h="100vh" justify="center">
        <Text size="xl">Error: {session.error?.message || "No session found."}</Text>
      </Group>
    );
  }

  return (
    <Stack align="center" h="100vh" justify="center">
      <Text size="xl">Dashboard</Text>

      <Text>Hello, {session.data.user.name}</Text>

      <Image src={session.data.user.image || ""} alt="User Avatar" width={100} height={100} />
    </Stack>
  );
}
