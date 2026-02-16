import { Layout, Card, Statistic, Flex, Typography, Tag } from "antd";
import { ArrowDownOutlined, ArrowUpOutlined } from "@ant-design/icons";
import CryptoContext from "../../context/crypto-context";
import { useContext } from "react";
import { capitalize } from "../../utils";

const siderStyle = {
  backgroundColor: "#302f2c",
  padding: "1rem",
  fontFamily: "Ubuntu, sans-serif",
  fontWeight: 500,
  borderRadius: "0 24px 24px 0",
};

const CardStyle = {
  backgroundColor: "#f7f4e8",
  marginBottom: "1rem",
};
export default function AppSider() {
  const { assets } = useContext(CryptoContext);

  return (
    <Layout.Sider width="25%" style={siderStyle}>
      {assets.map((asset) => (
        <Card key={asset.id} style={CardStyle}>
          <Statistic
            title={capitalize(asset.id)}
            value={asset.totalAmount}
            precision={2}
            styles={{ content: { color: asset.grow ? "#3f8600" : "#cf1322" } }}
            prefix={asset.grow ? <ArrowUpOutlined /> : <ArrowDownOutlined />}
            suffix="$"
          />
          <Flex vertical gap="small" style={{ marginTop: "1rem" }}>
            {[
              {
                title: "Total Profit",
                value: asset.totalProfit,
                withTag: true,
              },
              {
                title: "Assets Amount",
                value: asset.amount,
                isPlain: true,
              },
              // {
              //   title: "Differnce",
              //   value: asset.growPercent,
              // },
            ].map((item, index) => (
              <Flex
                key={index}
                justify="space-between"
                style={{ fontSize: "14px", padding: "4px 0" }}
              >
                <span>{item.title}</span>
                <span>
                  {item.withTag && (
                    <Tag color={asset.grow ? "green" : "red"}>
                      {asset.growPercent} %
                    </Tag>
                  )}
                  {item.isPlain && item.value}
                  {!item.isPlain && (
                    <Typography.Text type={asset.grow ? "success" : "danger"}>
                      {item.value.toFixed(2)} $
                    </Typography.Text>
                  )}
                </span>
              </Flex>
            ))}
          </Flex>
        </Card>
      ))}
    </Layout.Sider>
  );
}
