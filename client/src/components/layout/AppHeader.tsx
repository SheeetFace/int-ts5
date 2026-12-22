import { Box, Text } from '@mantine/core';

export function AppHeader() {
  return (
    <Box
      component="header"
      px="md"
      py="sm"
      bg="white"
      style={{ borderBottom: '1px solid var(--mantine-color-gray-3)' }}
    >
      <Text fw={800} size="lg" c="blue" tt="uppercase" style={{ letterSpacing: 5 }}>
        THE APP
      </Text>
    </Box>
  );
}