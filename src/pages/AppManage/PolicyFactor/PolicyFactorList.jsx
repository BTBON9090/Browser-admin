import React, { useState } from 'react';
import { 
  Table, Button, Input, Select, Space, Row, Col, 
  Modal, message, Tag 
} from 'antd';
import { 
  SearchOutlined, PlusOutlined, 
  ExclamationCircleOutlined 
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
// 1. 引入国际化钩子
import { useTranslation } from 'react-i18next';

const { confirm } = Modal;

const PolicyFactorList = () => {
  const navigate = useNavigate();
  const { t } = useTranslation(); // 2. 获取 t 函数
  const [selectedRowKeys, setSelectedRowKeys] = useState([]);

  // 模拟数据
  const dataSource = [
    { key: '1', app: '身份证号-中国', pos: '前后字符脱敏', desc: '描述文本描述文本...', scope: '通用', type: '内置' },
    { key: '2', app: '手机号码-中国', pos: '前后字符脱敏', desc: '描述文本描述文本...', scope: '通用', type: '内置' },
    { key: '3', app: '合同编号', pos: '中间字符脱敏', desc: '描述文本描述文本...', scope: '通用', type: '自定义' },
    { key: '4', app: '家庭住址', pos: '中间字符脱敏', desc: '描述文本描述文本...', scope: '专用：雪诺科技', type: '自定义' },
    { key: '5', app: '机密文件', pos: '中间字符脱敏', desc: '描述文本描述文本...', scope: '专用：明道云', type: '自定义' },
  ];

  // 3. 定义跳转编辑的函数 (修复 handleEdit is not defined)
  const handleEdit = (key) => {
    navigate(`/apps/policy/edit/${key}`);
  };

  // 4. 定义删除函数
  const handleDelete = (key) => {
    confirm({
      title: t('common.confirmDelete'),
      icon: <ExclamationCircleOutlined />,
      content: t('common.confirmDeleteContent'),
      onOk() {
        message.success(t('common.success'));
        // 如果是批量删除，清空选择
        if (key === 'batch') {
          setSelectedRowKeys([]);
        }
      },
    });
  };

  const columns = [
    {
      title: t('policy.columns.app'), // 使用国际化 key
      dataIndex: 'app',
      render: (text) => (
        <Space>
           <div style={{ width: 16, height: 16, background: '#1890ff', borderRadius: 2 }}></div>
           <span>{text}</span>
        </Space>
      )
    },
    { title: t('policy.columns.position'), dataIndex: 'pos' },
    { title: t('policy.columns.desc'), dataIndex: 'desc', ellipsis: true },
    { title: t('policy.columns.scope'), dataIndex: 'scope' },
    { 
      title: t('policy.columns.type'), 
      dataIndex: 'type',
      render: (text) => <Tag>{text}</Tag>
    },
    {
      title: t('common.action'),
      render: (_, record) => (
        <Space split={<div style={{ width: 1, height: 14, background: '#e8e8e8' }} />}>
          {/* 调用 handleEdit */}
          <a onClick={() => handleEdit(record.key)}>{t('common.edit')}</a>
          <a>克隆</a>
          <a style={{ color: '#ff4d4f' }} onClick={() => handleDelete(record.key)}>{t('common.delete')}</a>
        </Space>
      )
    },
  ];

  const onSelectChange = (newSelectedRowKeys) => {
    setSelectedRowKeys(newSelectedRowKeys);
  };

  const rowSelection = {
    selectedRowKeys,
    onChange: onSelectChange,
  };

  return (
    <div style={{ padding: 24, background: '#fff', minHeight: '100%' }}>
      <h2 style={{ fontSize: 20, fontWeight: 500, marginBottom: 24 }}>{t('policy.title')}</h2>

      {/* 筛选栏 */}
      <div style={{ background: '#f5f7fa', padding: 24, borderRadius: 4, marginBottom: 24 }}>
        <Row gutter={24}>
           <Col span={8}>
              <Input placeholder={t('policy.searchPlaceholder')} prefix={<SearchOutlined style={{ color: '#ccc' }} />} />
           </Col>
           <Col span={6}>
              <Select placeholder={t('policy.columns.position')} style={{ width: '100%' }} allowClear>
                 <Select.Option value="1">前后字符脱敏</Select.Option>
                 <Select.Option value="2">中间字符脱敏</Select.Option>
              </Select>
           </Col>
           <Col span={6}>
              <Select placeholder={t('policy.columns.type')} style={{ width: '100%' }} allowClear>
                 <Select.Option value="1">内置</Select.Option>
                 <Select.Option value="2">自定义</Select.Option>
              </Select>
           </Col>
           <Col span={4} style={{ textAlign: 'right' }}>
              <Space>
                 <Button type="primary">{t('common.search')}</Button>
                 <Button>{t('common.reset')}</Button>
              </Space>
           </Col>
        </Row>
      </div>

      {/* 操作栏 */}
      <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => navigate('/apps/policy/create')}>
          {t('policy.addFactor')}
        </Button>

        {selectedRowKeys.length > 0 && (
           <Space>
              <span style={{ color: '#666' }}>已选 {selectedRowKeys.length} 项</span>
              <Button onClick={() => handleDelete('batch')}>{t('common.batchDelete')}</Button>
           </Space>
        )}
      </div>

      {/* 表格 */}
      <Table 
         rowSelection={rowSelection} 
         columns={columns} 
         dataSource={dataSource}
         pagination={{ total: 50, showQuickJumper: true, showSizeChanger: true }} 
      />
    </div>
  );
};

export default PolicyFactorList;