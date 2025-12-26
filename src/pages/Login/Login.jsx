import React, { useState } from 'react';
import { Form, Input, Button, Checkbox, message } from 'antd';
import { UserOutlined, LockOutlined, SafetyCertificateOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
// 1. 引入钩子
import { useTranslation } from 'react-i18next';
import './Login.css';

const Login = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  // 2. 获取 t 方法
  const { t } = useTranslation();

  // 模拟登录校验逻辑
  const onFinish = (values) => {
    setLoading(true); // 1. 开始转圈

    // 2. 模拟网络请求延迟 (1.5秒)
    setTimeout(() => {
      setLoading(false);

      // 演示：如果用户名是 "admin"，密码任意，则成功；否则失败
      if (values.username === 'admin') {
        message.success({ content: t('login.successMessage'), duration: 2 });
        // 3. 登录成功跳转到后台首页
        navigate('/apps/list');
      } else {
        message.error(t('login.errorMessage'));
      }
    }, 1500);
  };

  return (
    <div className="login-container">
      {/* 背景装饰 */}
      <div className="login-bg-circle circle-1"></div>
      <div className="login-bg-circle circle-2"></div>

      <div className="login-card">
        {/* Logo区域 */}
        <SafetyCertificateOutlined style={{ fontSize: 48, color: '#1677ff', marginBottom: 16 }} />
        <div className="login-title">{t('login.appTitle')}</div>
        <div className="login-subtitle">{t('login.appSubtitle')}</div>

        {/* 表单区域 */}
        <Form
          name="login_form"
          initialValues={{ remember: true }}
          onFinish={onFinish}
          size="large"
        >
          <Form.Item
            name="username"
            rules={[{ required: true, message: t('login.usernameRequired') }]}
          >
            <Input 
              prefix={<UserOutlined style={{ color: 'rgba(0,0,0,.25)' }} />} 
              placeholder={t('login.usernamePlaceholder')} 
            />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[{ required: true, message: t('login.passwordRequired') }]}
          >
            <Input.Password
              prefix={<LockOutlined style={{ color: 'rgba(0,0,0,.25)' }} />}
              placeholder={t('login.passwordPlaceholder')}
            />
          </Form.Item>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
            <Form.Item name="remember" valuePropName="checked" noStyle>
              <Checkbox>{t('login.rememberMe')}</Checkbox>
            </Form.Item>
            <a href="#!" onClick={(e) => e.preventDefault()} style={{ color: '#1677ff' }}>
              {t('login.forgotPassword')}
            </a>
          </div>

          <Form.Item>
            <Button type="primary" htmlType="submit" loading={loading} block>
              {loading ? t('login.authenticating') : t('login.loginButton')}
            </Button>
          </Form.Item>
        </Form>
      </div>
    </div>
  );
};

export default Login;