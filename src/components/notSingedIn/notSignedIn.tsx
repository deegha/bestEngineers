import {Box, Paper, Title, Text} from "@mantine/core";

export function NotSignedIn() {
  return (
    <Box
      p="xl"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Paper shadow="md" p="xl" radius="md">
        <Title order={2} ta="center" mb="lg">
          Welcome to Best Engineer
        </Title>
        <Text ta="center">Please sign in to complete your engineer profile.</Text>
      </Paper>
    </Box>
  );
}
