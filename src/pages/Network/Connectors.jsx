import React from 'react';
import { Card, List, Tag, Button, Typography } from 'antd';
import { EditOutlined, ApiOutlined, EllipsisOutlined } from '@ant-design/icons';

const { Meta } = Card;

const Connectors = () => {
  const data = [
    { title: 'AWS Direct Connect', desc: '专线连接 AWS 东京节点', status: 'Running', type: 'Cloud' },
    { title: 'Aliyun VPC', desc: '阿里云华东1区 VPC 互联', status: 'Running', type: 'Cloud' },
    { title: 'Local LDAP', desc: '本地目录服务同步连接器', status: 'Stopped', type: 'On-Prem' },
    { title: 'Custom API', desc: '第三方 CRM 数据同步接口', status: 'Running', type: 'API' },
  ];

  return (
    <div style={{ padding: 24 }}>
      <div style={{ marginBottom: 24, display: 'flex', justifyContent: 'space-between' }}>
         <Typography.Title level={4}>连接器管理</Typography.Title>
         <Button type="primary" icon={<ApiOutlined />}>新建连接器</Button>
      </div>
      
      <List
        grid={{ gutter: 16, column: 4, xs: 1, sm: 2, md: 3 }}
        dataSource={data}
        renderItem={item => (
          <List.Item>
            <Card
              actions={[
                <EditOutlined key="edit" />,
                <EllipsisOutlined key="ellipsis" />,
              ]}
            >
              <Meta
                avatar={<ApiOutlined style={{ fontSize: 24, color: '#1890ff' }} />}
                title={item.title}
                description={
                  <div style={{ height: 60 }}>
                    <div style={{ marginBottom: 8 }}>{item.desc}</div>
                    <Tag color={item.status === 'Running' ? 'green' : 'red'}>{item.status}</Tag>
                    <Tag>{item.type}</Tag>
                  </div>
                }
              />
            </Card>
          </List.Item>
        )}
      />
    </div>
  );
};

export default Connectors;