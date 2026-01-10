import { Button, Group, Stack, Text } from "@mantine/core";
import { IconBrandDiscord } from "@tabler/icons-react";
import { authClient } from "../src/lib/api/auth";

import { useQuery } from "@tanstack/react-query";

async function linkSocialAccount(provider: "discord" | "github") {
  const response = await authClient.linkSocial({
    provider,
    callbackURL: "http://localhost:5173/settings",
  });

  if (response.error) {
    console.error("Linking failed:", response.error);
    return;
  }

  if (response.data.redirect && response.data?.url) {
    window.open(response.data.url, "_blank");
  }
}

export default function Settings() {
  const linkedAccounts = useQuery({
    queryKey: ["linkedAccounts"],
    queryFn: async () => {
      const accounts = await authClient.listAccounts();
      if (accounts.error) {
        throw new Error(accounts.error.message);
      }

      return accounts.data.map((account) => account.providerId);
    },
  });

  if (linkedAccounts.isLoading) {
    return (
      <Group align="center" h="100vh" justify="center">
        <Text size="xl">Loading...</Text>
      </Group>
    );
  }

  if (linkedAccounts.isError) {
    return (
      <Group align="center" h="100vh" justify="center">
        <Text size="xl">Error: {linkedAccounts.error.message}</Text>
      </Group>
    );
  }

  if (!linkedAccounts.data) {
    return (
      <Group align="center" h="100vh" justify="center">
        <Text size="xl">No linked accounts found.</Text>
      </Group>
    );
  }

  return (
    <Stack align="center" h="100vh" justify="center">
      <Text size="xl">Settings</Text>

      <Text>Linked Accounts: {linkedAccounts.data.join(", ") || "None"}</Text>

      <Stack>
        <Button onClick={() => linkSocialAccount("discord")} leftSection={<IconBrandDiscord />} disabled={linkedAccounts.data.includes("discord")}>
          Link account with Discord
        </Button>
        <Button onClick={() => linkSocialAccount("github")} leftSection={<IconBrandDiscord />} disabled={linkedAccounts.data.includes("github")}>
          Link account with GitHub
        </Button>
      </Stack>
    </Stack>
  );
}
