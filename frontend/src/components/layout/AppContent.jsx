import { Layout, Typography } from "antd";
import { useCrypto } from "../../hooks/useCrypto";
import PorfolioChart from "./PorfolioChart";
import AssetsTable from "./AssetsTable";

const contentStyle = {
  textAlign: "center",
  minHeight: "calc(100vh - 60px)",
  lineHeight: "120px",
  color: "#302f2c",
  backgroundColor: "#efede3",
  padding: "1rem",
  fontFamily: "Ubuntu, sans-serif",
  fontWeight: 600,
};

export default function AppContent() {
  const { assets, crypto } = useCrypto();

  const cryptoPriceMap = crypto.reduce((acc, c) => {
    acc[c.id] = c.price;
    return acc;
  }, {});
  return (
    <Layout.Content style={contentStyle}>
      <Typography.Title
        style={{
          textAlign: "left",
        }}
        level={3}
      >
        Portfolio:{" "}
        {assets
          .map((asset) => asset.amount * cryptoPriceMap[asset.id])
          // {const coin = crypto.find((c) => c.id === asset.id);
          // return asset.amount * coin.price}
          .reduce((acc, v) => (acc += v), 0)
          .toFixed(2)}
        $
      </Typography.Title>
      <PorfolioChart />
      <AssetsTable />
    </Layout.Content>
  );
}
