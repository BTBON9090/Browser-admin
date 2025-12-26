import React from 'react';
import { Table, Input, DatePicker, Space, Tag } from 'antd';

const { RangePicker } = DatePicker;

const Logs = () => {
  const columns = [
    { title: '时间', dataIndex: 'time', width: 200 },
    { title: '操作人', dataIndex: 'user' },
    { title: 'IP 地址', dataIndex: 'ip' },
    { title: '模块', dataIndex: 'module' },
    { title: '行为', dataIndex: 'action' },
    { title: '结果', dataIndex: 'result', render: r => <Tag color={r === 'Success' ? 'green' : 'red'}>{r}</Tag> },
  ];

  const data = [
    { key: '1', time: '2024-12-25 10:00:01', user: 'Admin', ip: '192.168.1.1', module: '应用管理', action: '创建应用', result: 'Success' },
    { key: '2', time: '2024-12-25 09:45:22', user: 'User_01', ip: '10.2.1.5', module: '网关', action: '连接重置', result: 'Fail' },
  ];

  return (
    <div style={{ padding: 24, background: '#fff' }}>
       <Space style={{ marginBottom: 16 }}>
          <RangePicker showTime />
          <Input placeholder="输入用户名搜索" />
          <Input placeholder="输入IP搜索" />
       </Space>
       <Table columns={columns} dataSource={data} />
    </div>
  );
};

export default Logs;