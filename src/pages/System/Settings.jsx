import React from 'react';
import { Tabs, Form, Input, Button, Switch, Divider, Select } from 'antd';

const Settings = () => {
  return (
    <div style={{ padding: 24, background: '#fff', minHeight: '100%' }}>
       <Tabs tabPosition="left" items={[
          {
            label: '基础设置',
            key: '1',
            children: (
               <div style={{ maxWidth: 600, padding: 24 }}>
                  <Form layout="vertical">
                     <Form.Item label="系统名称"><Input defaultValue="Browser Admin" /></Form.Item>
                     <Form.Item label="管理员邮箱"><Input defaultValue="admin@snowtech.com" /></Form.Item>
                     <Form.Item label="系统语言">
                        <Select defaultValue="zh">
                           <Select.Option value="zh">中文</Select.Option>
                           <Select.Option value="en">English</Select.Option>
                        </Select>
                     </Form.Item>
                     <Button type="primary">保存更改</Button>
                  </Form>
               </div>
            )
          },
          {
            label: '安全设置',
            key: '2',
            children: (
               <div style={{ maxWidth: 600, padding: 24 }}>
                  <h3>登录安全</h3>
                  <div style={{ display: 'flex', justifyContent: 'space-between', margin: '16px 0' }}>
                     <span>强制开启双因素认证 (2FA)</span>
                     <Switch defaultChecked />
                  </div>
                  <Divider />
                  <h3>密码策略</h3>
                  <div style={{ display: 'flex', justifyContent: 'space-between', margin: '16px 0' }}>
                     <span>密码定期过期 (90天)</span>
                     <Switch />
                  </div>
               </div>
            )
          },
          { label: '通知配置', key: '3', children: <div style={{ padding: 24 }}>通知配置内容...</div> }
       ]} />
    </div>
  );
};

export default Settings;