import React, { useState } from 'react';
import { Layout, Button, Tabs, Switch, Breadcrumb, Space, Typography, theme } from 'antd';
import { ArrowLeftOutlined, DeleteOutlined } from '@ant-design/icons';
import { useNavigate, useParams } from 'react-router-dom';

// 1. 引入 useTranslation
import { useTranslation } from 'react-i18next';

import BasicInfo from './tabs/BasicInfo';
import DataSecurity from './tabs/DataSecurity';
import BehaviorControl from './tabs/BehaviorControl';

const { Content } = Layout;
const { Title } = Typography;

const AppDetail = () => {
  // 2. 必须放在这里（组件内部的最顶层）
  const { t } = useTranslation();
  
  const navigate = useNavigate();
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('1');
  const { token } = theme.useToken();

  const isEdit = !!id;
  // 使用翻译 key
  const appName = isEdit ? "HR人事管理" : t('appDetail.createTitle'); 

  const items = [
    { 
      key: '1', 
      label: t('appDetail.tabs.basic'), // "基础信息"
      children: <BasicInfo /> 
    },
    { 
      key: '2', 
      label: t('appDetail.tabs.behavior'), // "行为管控"
      children: <BehaviorControl /> 
    },
    { 
      key: '3', 
      label: t('appDetail.tabs.security'), // "数据安全"
      children: <DataSecurity /> 
    },
  ];

  return (
    <Layout style={{ height: '100%', background: '#f5f5f5' }}>
      <div style={{ 
        background: token.colorBgContainer, 
        padding: '12px 24px 0 24px', 
        borderBottom: '1px solid #f0f0f0',
        flexShrink: 0 
      }}>
        <Breadcrumb items={[
            { title: t('menu.appList'), onClick: () => navigate('/apps/list'), className: 'cursor-pointer' }, 
            { title: appName }
        ]} style={{ marginBottom: 8 }} />
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <Space align="center">
            <Button icon={<ArrowLeftOutlined />} type="text" onClick={() => navigate('/apps/list')} />
            <Title level={4} style={{ margin: 0 }}>{appName}</Title>
          </Space>
          
          <Space size="middle">
            <span style={{ color: '#999', fontSize: 12 }}>{t('common.lastUpdated')}: 2024-12-24 16:35</span>
            <Space>
               <span>{t('common.enable')}</span>
               <Switch defaultChecked />
            </Space>
            <div style={{ width: 1, height: 16, background: '#eee' }} />
            <Button icon={<DeleteOutlined />}>{t('appDetail.deleteApp')}</Button>
          </Space>
        </div>

        <Tabs 
          activeKey={activeTab} 
          onChange={setActiveTab} 
          items={items.map(item => ({ label: item.label, key: item.key }))}
          style={{ marginBottom: 0 }}
        />
      </div>

      <Content style={{ 
        padding: 16, 
        overflow: 'hidden', 
        height: '100%',
        display: 'flex',
        flexDirection: 'column'
      }}>
         <div style={{ flex: 1, height: '100%', overflow: 'hidden' }}>
            {items.find(i => i.key === activeTab)?.children}
         </div>
      </Content>
    </Layout>
  );
};

export default AppDetail;