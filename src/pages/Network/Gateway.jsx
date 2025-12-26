import React from 'react';
import { Table, Card, Row, Col, Statistic, Badge, Button, Space } from 'antd';
import { CheckCircleOutlined, SyncOutlined, ReloadOutlined } from '@ant-design/icons';

const Gateway = () => {
  const columns = [
    { title: '节点名称', dataIndex: 'name', render: text => <b>{text}</b> },
    { title: 'IP 地址', dataIndex: 'ip' },
    { title: '区域', dataIndex: 'region' },
    { title: '在线状态', dataIndex: 'status', render: s => s ? <Badge status="success" text="Online" /> : <Badge status="error" text="Offline" /> },
    { title: '连接数', dataIndex: 'conn' },
    { title: '操作', render: () => <a>重启服务</a> },
  ];

  const data = [
    { key: '1', name: 'Gateway-HK-01', ip: '192.168.1.10', region: 'Hong Kong', status: true, conn: 1240 },
    { key: '2', name: 'Gateway-SH-02', ip: '10.0.0.5', region: 'Shanghai', status: true, conn: 850 },
    { key: '3', name: 'Gateway-US-Legacy', ip: '172.16.0.3', region: 'Virginia', status: false, conn: 0 },
  ];

  return (
    <div style={{ padding: 24 }}>
       <Row gutter={16} style={{ marginBottom: 24 }}>
          <Col span={6}><Card><Statistic title="在线网关" value={2} suffix="/ 3" prefix={<CheckCircleOutlined style={{color: '#52c41a'}}/>} /></Card></Col>
          <Col span={6}><Card><Statistic title="当前总连接数" value={2090} prefix={<SyncOutlined spin />} /></Card></Col>
       </Row>

       <Card title="网关节点列表" extra={<Button icon={<ReloadOutlined />}>刷新状态</Button>}>
          <Table columns={columns} dataSource={data} />
       </Card>
    </div>
  );
};

export default Gateway;