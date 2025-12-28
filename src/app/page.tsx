"use client";

import { useList } from "@refinedev/core";
import {
  ShoppingOutlined,
  StarOutlined,
  CommentOutlined,
  GroupOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined
} from "@ant-design/icons";
import { Card, Col, Row, Statistic, Typography, Space, Table, Tag } from "antd";
import { Authenticated } from "@refinedev/core";
import { ThemedLayoutV2 } from "@refinedev/antd";
import React, { Suspense } from "react";

const { Title, Text } = Typography;

export default function DashboardPage() {
  const { data: products } = useList({
    resource: "products",
    pagination: { mode: "off" },
  });

  const { data: reviews } = useList({
    resource: "reviews",
    pagination: { mode: "off" },
  });

  const totalProducts = products?.total ?? 0;
  const totalReviews = reviews?.total ?? 0;

  const avgRating = products?.data?.reduce((acc, curr) => acc + (curr.rating || 0), 0) / (totalProducts || 1);
  const totalSales = 1250; // Mock data as per request for "analisis standar"

  return (
    <Suspense>
      <Authenticated key="dashboard-auth">
        <ThemedLayoutV2>
          <div style={{ padding: "24px" }}>
            <Title level={2}>Dashboard Analytics</Title>
            <Text type="secondary">Welcome back, Admin! Here&apos;s what&apos;s happening today.</Text>

            <Row gutter={[16, 16]} style={{ marginTop: "24px" }}>
              <Col xs={24} sm={12} lg={6}>
                <Card bordered={false} className="dashboard-card">
                  <Statistic
                    title="Total Products"
                    value={totalProducts}
                    prefix={<GroupOutlined style={{ color: '#3b82f6' }} />}
                    valueStyle={{ color: '#f1f5f9' }}
                  />
                </Card>
              </Col>
              <Col xs={24} sm={12} lg={6}>
                <Card bordered={false} className="dashboard-card">
                  <Statistic
                    title="Total Sales"
                    value={totalSales}
                    prefix={<ShoppingOutlined style={{ color: '#3b82f6' }} />}
                    valueStyle={{ color: '#f1f5f9' }}
                    suffix={<Text style={{ fontSize: 12, color: '#10b981' }}><ArrowUpOutlined /> 12%</Text>}
                  />
                </Card>
              </Col>
              <Col xs={24} sm={12} lg={6}>
                <Card bordered={false} className="dashboard-card">
                  <Statistic
                    title="Total Reviews"
                    value={totalReviews}
                    prefix={<CommentOutlined style={{ color: '#3b82f6' }} />}
                    valueStyle={{ color: '#f1f5f9' }}
                  />
                </Card>
              </Col>
              <Col xs={24} sm={12} lg={6}>
                <Card bordered={false} className="dashboard-card">
                  <Statistic
                    title="Average Rating"
                    value={avgRating}
                    precision={1}
                    prefix={<StarOutlined style={{ color: '#fbbf24' }} />}
                    valueStyle={{ color: '#f1f5f9' }}
                    suffix="/ 5.0"
                  />
                </Card>
              </Col>
            </Row>

            <Row gutter={[16, 16]} style={{ marginTop: "24px" }}>
              <Col xs={24} lg={16}>
                <Card title="Recent Products" bordered={false}>
                  <Table
                    dataSource={products?.data?.slice(0, 5)}
                    pagination={false}
                    rowKey="id"
                    size="small"
                  >
                    <Table.Column title="Product" dataIndex="title" />
                    <Table.Column title="Category" dataIndex="category" render={(cat) => <Tag color="blue">{cat}</Tag>} />
                    <Table.Column title="Price" dataIndex="price" render={(v) => `Rp ${new Intl.NumberFormat('id-ID').format(v)}`} />
                    <Table.Column title="Stock" dataIndex="stock" />
                  </Table>
                </Card>
              </Col>
              <Col xs={24} lg={8}>
                <Card title="Recent Reviews" bordered={false}>
                  <Space direction="vertical" style={{ width: '100%' }}>
                    {reviews?.data?.slice(0, 3).map((review) => (
                      <div key={review.id} style={{ padding: '8px', borderBottom: '1px solid #334155' }}>
                        <Text strong>{review.user_name}</Text>
                        <br />
                        <Tag color="gold">{review.rating} ★</Tag>
                        <Text type="secondary" ellipsis style={{ display: 'block', maxWidth: '200px' }}>
                          {review.comment}
                        </Text>
                      </div>
                    ))}
                    {(!reviews?.data || reviews.data.length === 0) && <Text type="secondary">No reviews yet.</Text>}
                  </Space>
                </Card>
              </Col>
            </Row>
          </div>
        </ThemedLayoutV2>
      </Authenticated>
    </Suspense>
  );
}
