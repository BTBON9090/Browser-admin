// src/pages/AppManage/AppList.jsx
import React, { useState } from 'react';
import { Table, Button, Input, Select, Space, Tag, Switch, Badge, Modal, message } from 'antd';
import { SearchOutlined, PlusOutlined, DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
// 1. 引入钩子
import { useTranslation } from 'react-i18next';

const AppList = () => {
  const navigate = useNavigate();
  // 2. 引入翻译函数
  const { t } = useTranslation();
  
  // 模拟列表数据
  const [data, setData] = useState([
    {
      key: '1',
      name: '公司 Wiki',
      address: 'https://wiki.corp.com',
      connectorGroup: '内网组',
      connectivity: true,
      authUsers: '全员',
      status: true,
    },
    {
      key: '2',
      name: 'CRM 系统',
      address: 'https://crm.sales.com',
      connectorGroup: 'AWS 专线',
      connectivity: false,
      authUsers: '销售部',
      status: false,
    },
  ]);

  // 处理删除
  const handleDelete = (key) => {
    Modal.confirm({
      title: '确认删除',
      content: '删除后无法恢复，确定要删除该应用吗？',
      onOk: () => {
        setData(data.filter(item => item.key !== key));
        message.success('删除成功');
      }
    });
  };

  // 表格列定义
  const columns = [
    {
      title: t('appList.title'),
      dataIndex: 'name',
      key: 'name',
      render: (text) => <b>{text}</b>,
    },
    {
      title: t('appList.address'),
      dataIndex: 'address',
      key: 'address',
      render: (text) => <a href={text} target="_blank" rel="noreferrer">{text}</a>,
    },
    {
      title: t('appList.connector'),
      dataIndex: 'connectorGroup',
      key: 'connectorGroup',
      render: (text) => <Tag color="blue">{text}</Tag>,
    },
    {
      title: t('appList.connectivity'),
      dataIndex: 'connectivity',
      key: 'connectivity',
      render: (connected) => (
        <Badge status={connected ? 'success' : 'error'} text={connected ? t('appList.success') : t('appList.failure')} />
      ),
    },
    {
      title: t('appList.authUser'),
      dataIndex: 'authUser',
      key: 'authUser',
    },
    {
      title: t('appList.status'),  
      dataIndex: 'status',
      key: 'status',
      // 注意：这里必须要有 record 参数，才能在里面使用 record.key
      render: (checked, record) => (
        <Switch 
          checked={checked} 
          onChange={(val) => {
             const newData = data.map(item => item.key === record.key ? {...item, status: val} : item);
             setData(newData);
             message.info(`${t('appList.statusChange')} ${val ? t('appList.enabled') : t('appList.disabled')}`);
          }} 
        />
      ),
    },
    {
      title: t('appList.action'),
      key: 'action',
      // 修复点：确保这里写的是 (_, record)，这样才能获取到当前行的数据 record
      render: (_, record) => (
        <Space size="middle">
          {/* 跳转到编辑页 */}
          <Button type="link" icon={<EditOutlined />} onClick={() => navigate(`/apps/edit/${record.key}`)}>{t('appList.settings')}</Button>
          <Button type="link" danger icon={<DeleteOutlined />} onClick={() => handleDelete(record.key)}>{t('appList.delete')}</Button>
        </Space>
      ),
    },
  ];

  return (
    <div>
      {/* 筛选栏 */}
      <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between' }}>
        <Space>
          <Input placeholder={t('appList.search')} prefix={<SearchOutlined />} style={{ width: 200 }} />
          <Select placeholder={t('appList.status')} style={{ width: 120 }} allowClear>
            <Select.Option value="1">{t('appList.enabled')}</Select.Option>
            <Select.Option value="0">{t('appList.disabled')}</Select.Option>
          </Select>
          <Button>{t('appList.query')}</Button>
        </Space>
        
        {/* 创建按钮：跳转到新页面 */}
        <Button type="primary" icon={<PlusOutlined />} onClick={() => navigate('/apps/create')}>
          {t('appList.create')}
        </Button>
      </div>

      {/* 表格 */}
      <Table 
        columns={columns} 
        dataSource={data} 
        pagination={{ defaultPageSize: 10, showSizeChanger: true, showTotal: (total) => `${t('appList.total')} ${total} ${t('appList.items')}` }}
      />
    </div>
  );
};

export default AppList;