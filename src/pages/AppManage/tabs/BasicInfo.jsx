// src/pages/AppManage/tabs/BasicInfo.jsx
import React, { useState, useEffect } from 'react';
import { Form, Input, Select, Switch, Radio, Button, Space, message, Alert, Avatar, List, Tag, Row, Col } from 'antd';
import { 
  PlusOutlined, CheckCircleFilled, UserOutlined, 
  ApartmentOutlined, TeamOutlined 
} from '@ant-design/icons';
import { useTranslation } from 'react-i18next';

const { TextArea } = Input;
const { Option } = Select;

const BasicInfo = () => {
  const [form] = Form.useForm();
  const [isVertical, setIsVertical] = useState(false);
  const [connectSuccess, setConnectSuccess] = useState(false); // 模拟连接状态

  // 引入翻译函数
  const { t } = useTranslation();

  // 响应式监听
  useEffect(() => {
    const handleResize = () => {
      setIsVertical(window.innerWidth < 1025);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const formLayoutProps = isVertical 
    ? { layout: 'vertical' } 
    : { layout: 'horizontal', labelCol: { span: 6 }, wrapperCol: { span: 18 } };

  // 模拟的用户数据
  const mockUsers = [
    { title: t('appDetail.wangPengYu'), desc: t('appDetail.localUser'), icon: <UserOutlined /> },
    { title: t('appDetail.qualityControl'), desc: t('appDetail.localUser'), icon: <ApartmentOutlined />, isDept: true },
    { title: t('appDetail.production'), desc: t('appDetail.enterpriseWechat'), icon: <TeamOutlined />, isDept: true },
    { title: t('appDetail.sunWeidong'), desc: t('appDetail.enterpriseWechat'), icon: <UserOutlined /> },
  ];

  return (
    // 外层容器：白色背景，圆角，Flex 布局以实现底部按钮固定
    <div style={{ 
      background: '#fff', 
      borderRadius: 8, 
      height: '100%', 
      display: 'flex', 
      flexDirection: 'column',
      overflow: 'hidden' // 防止双重滚动条
    }}>
      
      {/* 1. 上部滚动区域：包含表单 */}
      <div style={{ 
        flex: 1, 
        overflowY: 'auto', // 垂直滚动
        overflowX: 'auto', // 水平滚动（当宽度小于400时）
        padding: '24px 0' 
      }}>
        {/* 表单限制容器：最小400，最大800，居中 */}
        <div style={{ 
          maxWidth: 800, 
          minWidth: 400, // 核心需求：最小宽400
          margin: '0 auto',
          padding: '0 24px' // 内部留点余地
        }}>
          
          <Form
            form={form}
            {...formLayoutProps}
            initialValues={{ 
              name: t('appDetail.hrPersonnelManagement'),
              protocol: 'https://',
              url: t('appDetail.hrManager'),
              connectorGroup: t('appDetail.eastChina'),
              workbenchVisible: true,
              authType: t('appDetail.partial'),
              domains: `*.example.com\n*.class2.example.com\n192.168.3.95`
            }}
            size="large"
            colon={false}
          >
            {/* 应用名称 */}
            <Form.Item label={t('appDetail.applicationName')} name="name" rules={[{ required: true }]}>
               <Input suffix={<span style={{ color: '#ccc' }}>30/30</span>} />
            </Form.Item>

            {/* 网址 (组合输入框) */}
            <Form.Item label={t('appDetail.url')} required style={{ marginBottom: 0 }}>
              <Space.Compact style={{ width: '100%' }}>
                <Form.Item name="protocol" noStyle>
                  <Select style={{ width: 100 }}>
                    <Option value="http://">{t('appDetail.http')}</Option>
                    <Option value="https://">{t('appDetail.https')}</Option>
                  </Select>
                </Form.Item>
                <Form.Item name="url" noStyle rules={[{ required: true }]}>
                  <Input placeholder={t('appDetail.wwwExampleCom')} />
                </Form.Item>
              </Space.Compact>
              <div style={{ color: '#999', fontSize: 12, marginTop: 4 }}>This is extra text</div>
            </Form.Item>

            {/* 关联域名/IP */}
            <Form.Item label={t('appDetail.associatedDomainsOrIPs')} name="domains" style={{ marginTop: 24 }}>
              <TextArea 
                rows={4} 
                placeholder={t('appDetail.enterDomainsOrIPs')} 
                style={{ background: '#f5f5f5', border: 'none' }}
              />
              <div style={{ color: '#999', fontSize: 12, lineHeight: 1.5, marginTop: 4 }}>
                {t('appDetail.enterDomainsOrIPsExample')}
              </div>
            </Form.Item>

            {/* 连接器组 */}
            <Form.Item label={t('appDetail.connectorGroup')} name="connectorGroup" style={{ marginTop: 24 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Form.Item name="connectorGroup" noStyle>
                   <Select style={{ flex: 1 }} placeholder={t('appDetail.selectConnectorGroup')}>
                      <Option value="east_china">{t('appDetail.eastChina')}</Option>
                      <Option value="intranet">{t('appDetail.intranetGroup')}</Option>
                   </Select>
                </Form.Item>
                <Button type="link" icon={<PlusOutlined />} size="small">{t('appDetail.createConnectorGroup')}</Button>
              </div>
              
              <div style={{ marginTop: 12 }}>
                {!connectSuccess ? (
                   <Button type="primary" onClick={() => {
                       message.loading(t('appDetail.testingConnection'), 1).then(() => setConnectSuccess(true));
                   }}>{t('appDetail.testConnection')}</Button>
                ) : (
                   <Button type="primary" style={{ background: '#52c41a', borderColor: '#52c41a' }} icon={<CheckCircleFilled />}>
                      {t('appDetail.connectionSuccess')}
                   </Button>
                )}
              </div>
            </Form.Item>

            {/* 工作台可见 */}
            <Form.Item label={t('appDetail.workbenchVisible')} name="workbenchVisible">
              <Radio.Group>
                <Radio value={true}>{t('appDetail.yes')}</Radio>
                <Radio value={false}>{t('appDetail.no')}</Radio>
              </Radio.Group>
            </Form.Item>

            {/* 授权用户 (复杂 UI) */}
            <Form.Item label={t('appDetail.authorizedUsers')} name="authType">
              <Radio.Group>
                <Radio value={t('appDetail.allUsers')}>{t('appDetail.allUsers')}</Radio>
                <Radio value={t('appDetail.partialUsers')}>{t('appDetail.partialUsers')}</Radio>
              </Radio.Group>
            </Form.Item>

            <Form.Item wrapperCol={isVertical ? {} : { offset: 4, span: 20 }}>
               {/* 蓝色提示条 */}
               <Alert message={t('appDetail.invalidUsersWillBeRemoved')} type="info" showIcon closable style={{ marginBottom: 16 }} />
               
               {/* 统计栏 */}
               <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
                  <h3 style={{ margin: 0, fontSize: 16, fontWeight: 500 }}>{t('appDetail.basicConfig')}</h3>
               </div>
               <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <span style={{ fontWeight: 500 }}>{t('appDetail.selected')}：3个部门，5个成员</span>
                  <Button size="small" type="primary" ghost>{t('appDetail.edit')}</Button>
               </div>

               {/* 用户列表卡片 */}
               <div style={{ border: '1px solid #eee', borderRadius: 6 }}>
                  <Input prefix={<UserOutlined style={{color:'#ccc'}}/>} placeholder={t('appDetail.searchByName')} variant="borderless" style={{ borderBottom: '1px solid #eee', padding: 12 }} />
                  <div style={{ maxHeight: 300, overflowY: 'auto' }}>
                     <List
                        itemLayout="horizontal"
                        dataSource={mockUsers}
                        renderItem={item => (
                          <List.Item style={{ padding: '12px 16px', borderBottom: '1px solid #f0f0f0' }}>
                             <List.Item.Meta
                                avatar={<Avatar shape="square" icon={item.icon} style={{ backgroundColor: item.isDept ? '#722ed1' : '#1890ff' }} />}
                                title={<span>{item.title}</span>}
                                description={<div style={{ fontSize: 12, color: '#999' }}>{item.desc}</div>}
                             />
                          </List.Item>
                        )}
                     />
                  </div>
               </div>
            </Form.Item>
            
            {/* 底部留白，防止内容被底部栏遮挡视线 */}
            <div style={{ height: 20 }}></div> 
          </Form>
        </div>
      </div>

      {/* 2. 底部常驻按钮栏 */}
      <div style={{ 
        flexShrink: 0,
        padding: '16px 24px',
        borderTop: '1px solid #e8e8e8',
        background: '#fff',
        zIndex: 10,
        display: 'flex',
        alignItems: 'center',
        gap: 16
      }}>
        {/* 按钮居左对齐 */}
        <Button type="primary" onClick={() => message.success(t('basicInfo.saveSuccess'))} style={{ width: 80 }}>
           {t('basicInfo.save')}
        </Button>
        <Button style={{ width: 80 }}>
           {t('basicInfo.cancel')}
        </Button>
      </div>

    </div>
  );
};

export default BasicInfo;