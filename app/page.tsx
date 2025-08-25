"use client"; // required in Next.js app router

import React from "react";
import { Row, Col, Typography } from "antd";

const { Text } = Typography;

const boxStyle: React.CSSProperties = {
  background: "#ffffff",
  padding: "20px",
  textAlign: "center",
  borderRadius: "8px",
  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  fontSize: "16px",
};

const Pages = () => {
  return (
    <div style={{ padding: "40px", background: "#f5f5f5", minHeight: "100vh" }}>
      <Row gutter={[16, 16]}>
        {/* Column 1 → Menu */}
        <Col span={6}>
          <div style={boxStyle}>
            <Text strong>Menu</Text>
          </div>
        </Col>

        {/* Column 2 → Content */}
        <Col span={12}>
          <div style={boxStyle}>
            <Text strong>Content</Text>
          </div>
        </Col>

        {/* Column 3 → Sidebar */}
        <Col span={6}>
          <div style={boxStyle}>
            <Text strong>Sidebar</Text>
          </div>
        </Col>
      </Row>
    </div>
  );
};

export default Pages;
