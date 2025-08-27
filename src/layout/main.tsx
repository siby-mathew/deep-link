import { Box, Container } from "@chakra-ui/react";
import type { ReactNode } from "react";
export const AppLayout: React.FC<{ children: ReactNode }> = ({ children }) => {
  return (
    <Container w="100%" my={5}>
      <Box>{children}</Box>
    </Container>
  );
};
