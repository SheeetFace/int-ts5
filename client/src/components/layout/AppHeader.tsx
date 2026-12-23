import { Box, Text } from '@mantine/core';

export function AppHeader() {
  return (
    <Box px="md" py="sm">
      <Text fw={800} size="lg" c="blue" style={{ letterSpacing: 5 }}>
        THE APP
      </Text>
    </Box>
  );
}