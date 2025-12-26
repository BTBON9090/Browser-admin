import React from 'react';
import { Typography, Card, Input, Button, Table, Badge } from 'antd';
import { CopyOutlined } from '@ant-design/icons';

const { Title, Paragraph } = Typography;

const OpenAPI = () => {
  const columns = [
    { title: 'Token 名称', dataIndex: 'name' },
    { title: '权限范围', dataIndex: 'scope' },
    { title: '创建时间', dataIndex: 'date' },
    { title: '状态', dataIndex: 'status', render: () => <Badge status="success" text="有效" /> }
  ];

  return (
    <div style={{ padding: 24 }}>
       <Card style={{ marginBottom: 24 }}>
          <Title level={4}>开发者 API</Title>
          <Paragraph>
             通过 API 密钥，您可以从第三方系统调用 Browser Admin 的管理接口，实现自动化运维。
          </Paragraph>
          <div style={{ background: '#f5f5f5', padding: 16, borderRadius: 4, display: 'flex', alignItems: 'center' }}>
             <span style={{ marginRight: 12, fontWeight: 'bold' }}>API Endpoint:</span>
             <code>https://api.browser-admin.com/v1/</code>
          </div>
       </Card>

       <Card title="Access Tokens" extra={<Button type="primary">生成新 Token</Button>}>
          <Table 
             columns={columns} 
             dataSource={[
                { key:1, name: 'CI/CD Pipeline', scope: 'Read-only', date: '2024-12-01' },
                { key:2, name: 'Ops Script', scope: 'Full Access', date: '2024-11-20' }
             ]} 
          />
       </Card>
    </div>
  );
};

export default OpenAPI;