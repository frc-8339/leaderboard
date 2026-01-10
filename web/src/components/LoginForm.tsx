import { Button, Stack, Title } from "@mantine/core";
import { IconBrandDiscord, IconBrandGithub } from "@tabler/icons-react";
import { authClient } from "../lib/api/auth";

async function loginWithSocialProvider(provider: "discord" | "github") {
  const response = await authClient.signIn.social({
    provider,
    callbackURL: "http://localhost:5173/dashboard",
  });

  if (response.error) {
    console.error("Login failed:", response.error);
    return;
  }

  if (response.data.redirect && response.data?.url) {
    window.open(response.data.url, "_blank");
  }
}

export default function LoginForm() {
  return (
    <Stack>
      <Title order={2}>Login</Title>
      <Button onClick={() => loginWithSocialProvider("discord")} leftSection={<IconBrandDiscord />}>
        Login with Discord
      </Button>
      <Button onClick={() => loginWithSocialProvider("github")} leftSection={<IconBrandGithub />}>
        Login with GitHub
      </Button>
    </Stack>
  );
}
