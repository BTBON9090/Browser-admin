import React from 'react';
import { Layout, Tree, Table, Button, Space, Tag, Input, Row, Col } from 'antd';
import { PlusOutlined, SearchOutlined, UserOutlined, TeamOutlined } from '@ant-design/icons';
import { useTranslation } from 'react-i18next';

const { Sider, Content } = Layout;

const UserList = () => {
  const { t } = useTranslation();

  // 模拟部门树
  const treeData = [
    {
      title: 'SnowTech Corp',
      key: '0-0',
      icon: <TeamOutlined />,
      children: [
        { title: '研发部', key: '0-0-0', icon: <TeamOutlined /> },
        { title: '市场部', key: '0-0-1', icon: <TeamOutlined /> },
        { title: '财务部', key: '0-0-2', icon: <TeamOutlined /> },
      ],
    },
  ];

  // 模拟用户数据
  const columns = [
    { title: '姓名', dataIndex: 'name', render: text => <Space><UserOutlined />{text}</Space> },
    { title: '邮箱', dataIndex: 'email' },
    { title: '部门', dataIndex: 'dept' },
    { title: '状态', dataIndex: 'status', render: status => <Tag color={status === 'Active' ? 'success' : 'error'}>{status}</Tag> },
    { title: t('common.action'), render: () => <a>{t('common.edit')}</a> },
  ];

  const data = [
    { key: '1', name: 'Admin User', email: 'admin@snowtech.com', dept: '研发部', status: 'Active' },
    { key: '2', name: 'John Doe', email: 'john@snowtech.com', dept: '市场部', status: 'Active' },
    { key: '3', name: 'Jane Smith', email: 'jane@snowtech.com', dept: '财务部', status: 'Inactive' },
  ];

  return (
    <Layout style={{ background: '#fff', padding: 24, height: '100%' }}>
      <Sider width={250} style={{ background: '#fff', borderRight: '1px solid #f0f0f0', paddingRight: 24 }}>
        <Input prefix={<SearchOutlined />} placeholder="搜索部门" style={{ marginBottom: 16 }} />
        <Tree showIcon defaultExpandAll treeData={treeData} />
      </Sider>
      <Content style={{ paddingLeft: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
          <Space>
             <Input placeholder="搜索用户" prefix={<SearchOutlined />} />
             <Button>{t('common.search')}</Button>
          </Space>
          <Button type="primary" icon={<PlusOutlined />}>新增用户</Button>
        </div>
        <Table columns={columns} dataSource={data} />
      </Content>
    </Layout>
  );
};

export default UserList;