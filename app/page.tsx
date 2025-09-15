'use client'
// pages/index.js
import React from "react";
import { Layout, Menu } from "antd";

const { Header, Sider, Content, Footer } = Layout;

export default function HomePage() {
  return (
    <Layout style={{ minHeight: "100vh", backgroundColor: "#f0f2f5" }}>
      {/* Header */}
      <Header
        style={{
          color: "white",
          fontSize: "22px",
          fontWeight: "bold",
          textAlign: "center",
          backgroundColor: "#1890ff", // Ant Design blue
          boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
        }}
      >
         My antd simple desain
      </Header>

      <Layout>
        {/* Sider with Menu */}
        <Sider
          width={200}
          style={{
            backgroundColor: "#fff",
            borderRight: "1px solid #e8e8e8",
          }}
        >
          <Menu
            mode="inline"
            defaultSelectedKeys={["1"]}
            style={{
              height: "100%",
              borderRight: 0,
              backgroundColor: "#fff",
            }}
            items={[
              { key: "1", label: "🏠 Home" },
              { key: "2", label: "ℹ️ About" },
              { key: "3", label: "📞 Contact" },
            ]}
          />
        </Sider>

        {/* Content */}
        <Layout style={{ padding: "20px" }}>
          <Content
            style={{
              background: "#ffffff",
              padding: "24px",
              minHeight: "70vh",
              borderRadius: "10px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            }}
          >
            <h2 style={{ color: "#1890ff" }}>Welcome to My Page</h2>
            <p style={{ fontSize: "16px", color: "#555" }}>
            Kami adalah perusahaan kecil yang bergerak di bidang desain web
              dan layanan digital. 
              <br />
              membantu umkm dan startup dalam mengembangkan produk mereka di dunia digital
            </p>
          </Content>

          {/* Footer */}
          <Footer
            style={{
              textAlign: "center",
              backgroundColor: "#fafafa",
              borderTop: "1px solid #e8e8e8",
              padding: "12px",
              color: "#888",
            }}
          >
          </Footer>
        </Layout>
      </Layout>
    </Layout>
  );
}
