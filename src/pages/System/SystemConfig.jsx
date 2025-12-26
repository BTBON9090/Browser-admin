import React, { useState, useEffect } from 'react';
import { 
  Tabs, Switch, Checkbox, Button, Input, Select, 
  Space, Typography, theme, message, Form, Radio, 
  Alert, Table, InputNumber 
} from 'antd';
import { 
  EditOutlined, QuestionCircleOutlined, PlusOutlined, 
  MinusOutlined 
} from '@ant-design/icons';

const { Title } = Typography;

// --- 封装通用的设置区块 ---
const SettingSection = ({ title, children, onSave, isEditing, setIsEditing }) => {
  return (
    <div style={{ 
      background: '#fff', 
      padding: 24, 
      borderRadius: 8, 
      marginBottom: 16,
      border: '1px solid #f0f0f0' 
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div style={{ width: 4, height: 16, background: '#333', marginRight: 12, borderRadius: 2 }} />
          <span style={{ fontSize: 16, fontWeight: 600, color: '#333' }}>{title}</span>
        </div>
        <div>
          {isEditing ? (
             <Space>
               <Button type="primary" onClick={() => { onSave(); setIsEditing(false); }}>保存更改</Button>
               <Button onClick={() => setIsEditing(false)}>取消</Button>
             </Space>
          ) : (
             <Button icon={<EditOutlined />} onClick={() => setIsEditing(true)}>编辑</Button>
          )}
        </div>
      </div>
      {children}
    </div>
  );
};

const SystemConfig = () => {
  const [activeTab, setActiveTab] = useState('auth');
  const [form] = Form.useForm();
  
  // --- 响应式逻辑 (统一规则) ---
  const [isVertical, setIsVertical] = useState(false);
  useEffect(() => {
    const handleResize = () => {
      setIsVertical(window.innerWidth < 1025);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // 统一的表单布局 Props
  const formLayout = isVertical 
    ? { layout: 'vertical' } 
    : { layout: 'horizontal', labelCol: { span: 6 }, wrapperCol: { span: 18 } };

  // --- 状态管理 ---
  const [editModes, setEditModes] = useState({
    login: false,
    session: false,
    sms: true, // 默认展开演示
    email: true
  });

  const toggleEdit = (key, val) => setEditModes(prev => ({ ...prev, [key]: val }));

  // --- Tab 1: 认证与安全 (重构为 Form 布局) ---
  const renderAuthTab = () => (
    <>
      <SettingSection 
        title="登录方式" 
        isEditing={editModes.login} 
        setIsEditing={(v) => toggleEdit('login', v)}
        onSave={() => message.success('保存成功')}
      >
        <Form {...formLayout} colon={false} disabled={!editModes.login}>
          {/* 密码登录 */}
          <Form.Item label="密码登录">
             <div style={{ display: 'flex', alignItems: 'center', height: 32 }}>
                <Switch defaultChecked />
                <span style={{ marginLeft: 12, color: '#999', fontSize: 12 }}>启用后，用户可通过密码进行登录</span>
             </div>
             <div style={{ marginTop: 16, background: '#f9f9f9', padding: 16, borderRadius: 4 }}>
                <Checkbox.Group options={['账号登录', '手机号登录', '邮箱登录']} defaultValue={['account', 'phone']} />
             </div>
          </Form.Item>

          <Form.Item label="验证码登录">
             <div style={{ display: 'flex', alignItems: 'center', height: 32 }}>
                <Switch defaultChecked />
                <span style={{ marginLeft: 12, color: '#999', fontSize: 12 }}>启用后，用户可通过验证码进行登录</span>
             </div>
             <div style={{ marginTop: 16, background: '#f9f9f9', padding: 16, borderRadius: 4 }}>
                <Checkbox.Group options={['手机号登录', '邮箱登录']} defaultValue={['phone']} />
             </div>
          </Form.Item>
        </Form>
      </SettingSection>

      <SettingSection 
        title="会话设置" 
        isEditing={editModes.session} 
        setIsEditing={(v) => toggleEdit('session', v)}
        onSave={() => message.success('保存成功')}
      >
        <Form {...formLayout} colon={false} disabled={!editModes.session}>
            <Form.Item label={<span>会话超时时间 <QuestionCircleOutlined style={{color:'#ccc'}}/></span>}>
               <Space>
                  <Select defaultValue={30} style={{ width: 120 }} options={[{value:30, label:'30'}, {value:60, label:'60'}]} />
                  <span>分钟</span>
                  <span style={{ color: '#999', fontSize: 12, marginLeft: 8 }}>可设置 10分钟~1440分钟</span>
               </Space>
            </Form.Item>
            
            <Form.Item label={<span>账号同时在线 <QuestionCircleOutlined style={{color:'#ccc'}}/></span>}>
                <Switch defaultChecked />
                <div style={{ marginTop: 8, color: '#999', fontSize: 12 }}>超出在线数量后，将踢出最先登录的账号</div>
                <div style={{ marginTop: 12, background: '#f9f9f9', padding: 16, borderRadius: 4 }}>
                   <Space>
                      <span>允许同时在线</span>
                      <InputNumber defaultValue={50} style={{ width: 80 }} 
                        addonBefore={<MinusOutlined />} addonAfter={<PlusOutlined />} controls={false} 
                      />
                      <span>台设备</span>
                   </Space>
                </div>
            </Form.Item>
        </Form>
      </SettingSection>
    </>
  );

  // --- Tab 2: 消息通道 (新设计) ---
  const renderMessageTab = () => {
    // 短信模板表格列
    const smsColumns = [
        { title: '应用场景', dataIndex: 'scene', width: 150, render: t => <b>{t}</b> },
        { title: '短信模板ID', dataIndex: 'id', render: t => <Input defaultValue={t} style={{ background: '#f5f5f5', border: 'none' }} /> },
        { title: '短信签名', dataIndex: 'sign', render: t => <Input defaultValue={t} style={{ background: '#f5f5f5', border: 'none' }} /> },
        { title: '短信模板示例', dataIndex: 'example', ellipsis: true, render: t => <span style={{ color: '#666' }}>{t}</span> },
    ];
    const smsData = [
        { key:1, scene: '登录', id: 'SMS_237328937', sign: '雪诺科技', example: '您的验证码为：${code1}，请勿泄露给他人！' },
        { key:2, scene: '找回密码', id: 'SMS_237328937', sign: '雪诺科技', example: '您的验证码为：${code1}，请勿向任何提供此验证码。' },
    ];

    // 输入框样式（灰色背景）
    const inputBgStyle = { background: '#f5f5f5', border: 'none' };

    return (
      <>
        {/* 1. 短信通道 */}
        <SettingSection 
          title="短信通道" 
          isEditing={editModes.sms} 
          setIsEditing={(v) => toggleEdit('sms', v)}
          onSave={() => message.success('短信配置已保存')}
        >
          <div style={{ marginBottom: 24 }}>
             <Alert message="您还没有配置短信模板，员工可能无法接收到认证短信。" type="info" showIcon closable />
          </div>

          <Form {...formLayout} colon={false} disabled={!editModes.sms} labelAlign="left">
             <Form.Item label="短信平台">
                <Select defaultValue="aliyun" style={{ width: '100%' }} options={[{ value: 'aliyun', label: '阿里云' }]} className="bg-gray-select" />
             </Form.Item>
             <Form.Item label="短信签名">
                <Input placeholder="请输入" style={inputBgStyle} />
             </Form.Item>
             <Form.Item label="AccessKeyId">
                <Input placeholder="请输入" style={inputBgStyle} />
             </Form.Item>
             <Form.Item label="SecretKey">
                <Input.Password placeholder="请输入" style={inputBgStyle} />
             </Form.Item>
             <Form.Item label="RegionId">
                <Input placeholder="请输入" style={inputBgStyle} />
             </Form.Item>

             {/* 模板表格 */}
             <Form.Item label="短信模板" wrapperCol={isVertical ? { span: 24 } : { span: 24 }}>
                {/* 如果是水平布局，这里需要特殊处理对齐，或者让表格独占一行。
                    为了美观，我们让表格在任何模式下都独占一行，或者在 wrapperCol 中缩进 */}
                <div style={{ marginLeft: isVertical ? 0 : '25%' }}>
                    <div style={{ border: '1px solid #f0f0f0', borderRadius: 4 }}>
                       <Table columns={smsColumns} dataSource={smsData} pagination={false} size="small" />
                    </div>
                </div>
             </Form.Item>
          </Form>
        </SettingSection>

        {/* 2. 邮件通道 */}
        <SettingSection 
          title="邮件通道" 
          isEditing={editModes.email} 
          setIsEditing={(v) => toggleEdit('email', v)}
          onSave={() => message.success('邮件配置已保存')}
        >
          <Form {...formLayout} colon={false} disabled={!editModes.email} labelAlign="left">
             <Form.Item label="服务器地址">
                <Input placeholder="请输入 SMTP 服务器地址" style={inputBgStyle} />
             </Form.Item>
             <Form.Item label="SSL/TLS">
                <Radio.Group defaultValue="none">
                   <Radio value="none">无</Radio>
                   <Radio value="ssl">SSL</Radio>
                   <Radio value="tls">TLS / STARTTLS</Radio>
                </Radio.Group>
             </Form.Item>
             <Form.Item label="端口">
                <Input placeholder="请输入" style={{ ...inputBgStyle, width: 200 }} />
             </Form.Item>
             <Form.Item label="发件人邮箱">
                <Input placeholder="请输入发件人邮箱" style={inputBgStyle} />
             </Form.Item>
             <Form.Item label="用户名">
                <Input placeholder="请输入 SMTP 用户名" style={inputBgStyle} />
             </Form.Item>
             <Form.Item label="密码">
                <Input.Password placeholder="请输入 SMTP 密码" style={inputBgStyle} />
             </Form.Item>
             
             {/* 分割线 */}
             <div style={{ height: 1, background: '#f0f0f0', margin: '24px 0' }} />

             {/* 测试收件区域 */}
             <div style={{ marginLeft: isVertical ? 0 : '25%' }}>
                <div style={{ border: '1px solid #e8e8e8', padding: 24, borderRadius: 4 }}>
                   <div style={{ marginBottom: 16, fontWeight: 500 }}>测试收件邮箱 <span style={{ color: '#999', fontWeight: 'normal', fontSize: 12, marginLeft: 8 }}>请先保存上方邮件通道配置后再测试！</span></div>
                   <div style={{ display: 'flex' }}>
                      <Input placeholder="请输入邮箱" style={{ ...inputBgStyle, marginRight: 16 }} />
                      <Button style={{ color: '#1677ff', borderColor: '#1677ff' }}>发送测试邮件</Button>
                   </div>
                </div>
             </div>
          </Form>
        </SettingSection>
      </>
    );
  };

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '24px 24px 0 24px', background: '#fff', borderBottom: '1px solid #f0f0f0' }}>
         <Title level={4} style={{ marginTop: 0, marginBottom: 24 }}>系统设置</Title>
         <Tabs 
           activeKey={activeTab} 
           onChange={setActiveTab}
           items={[
             { key: 'auth', label: '认证与安全' },
             { key: 'message', label: '消息通道' },
             { key: 'cleanup', label: '定时清理' }
           ]}
           style={{ marginBottom: -1 }} 
         />
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: 24, background: '#f5f7fa' }}>
         <div style={{ maxWidth: 800, minWidth: 400, margin: '0 auto' }}>
            {activeTab === 'auth' && renderAuthTab()}
            {activeTab === 'message' && renderMessageTab()}
            {activeTab === 'cleanup' && <div style={{textAlign:'center', padding:50, color:'#999'}}>定时清理功能开发中...</div>}
         </div>
      </div>
    </div>
  );
};

export default SystemConfig;