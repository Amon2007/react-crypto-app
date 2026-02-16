import { Flex, Typography } from "antd";

export default function CoinInfo({ coin, withSymbol }) {
  return (
    <Flex align="center" style={{ marginRight: 10, padding: 2 }}>
      <img src={coin.icon} alt={coin.name} style={{ width: 40 }} />
      <Typography.Title level={2} style={{ margin: 0, padding: 10 }}>
        {withSymbol && <span>({coin.symbol}) </span>}
        {coin.name}
      </Typography.Title>
      <Typography.Title level={2} style={{ margin: 0 }}></Typography.Title>
    </Flex>
  );
}
