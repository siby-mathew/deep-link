import { Button, Container, useClipboard } from "@chakra-ui/react";

import Head from "next/head";

export default function Home() {
  const { onCopy } = useClipboard("TESTCODESIBY");
  const onClickHandler = () => {
    onCopy();
    window.location.href = "https://dev-net.solmail.so/";
  };
  return (
    <>
      <Head>
        <title>Welcome to solmail</title>
      </Head>
      <Container maxW={"full"} px={0} py={5}>
        <h1 style={{ fontWeight: "bold", fontSize: 30 }}>Solmail</h1>
        <Button onClick={onClickHandler}>Playstore</Button>
      </Container>
    </>
  );
}
