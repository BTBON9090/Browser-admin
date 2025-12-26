import React from 'react';
import { Tabs, Table, Button, Tag, Upload } from 'antd';
import { UploadOutlined, CloudDownloadOutlined } from '@ant-design/icons';

const Browsers = () => {
  const columns = [
    { title: '版本号', dataIndex: 'version', render: t => <b>{t}</b> },
    { title: '发布时间', dataIndex: 'date' },
    { title: '平台', dataIndex: 'platform', render: t => <Tag color="blue">{t}</Tag> },
    { title: '强制更新', dataIndex: 'force', render: f => f ? '是' : '否' },
    { title: '下载', render: () => <Button type="link" icon={<CloudDownloadOutlined />}>安装包</Button> },
  ];

  const data = [
    { key: '1', version: 'v2.1.0', date: '2024-12-20', platform: 'Windows', force: true },
    { key: '2', version: 'v2.1.0', date: '2024-12-20', platform: 'macOS', force: true },
    { key: '3', version: 'v2.0.5', date: '2024-11-15', platform: 'Windows', force: false },
  ];

  return (
    <div style={{ padding: 24, background: '#fff', minHeight: '100%' }}>
       <Tabs
         defaultActiveKey="1"
         items={[
           {
             label: '版本管理',
             key: '1',
             children: (
                <div>
                   <div style={{ marginBottom: 16 }}>
                      <Button type="primary" icon={<UploadOutlined />}>发布新版本</Button>
                   </div>
                   <Table columns={columns} dataSource={data} />
                </div>
             )
           },
           { label: '插件管理', key: '2', children: <div>插件管理列表开发中...</div> },
         ]}
       />
    </div>
  );
};

export default Browsers;