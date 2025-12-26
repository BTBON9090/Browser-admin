import React, { useState } from 'react';
import { Layout, Menu, Button, Dropdown, Avatar, Space, theme, message, ConfigProvider } from 'antd';
import {
  UserOutlined, AppstoreOutlined, GatewayOutlined, ApiOutlined,
  LaptopOutlined, BarChartOutlined, FileTextOutlined,
  GlobalOutlined, SettingOutlined, TranslationOutlined, LogoutOutlined
} from '@ant-design/icons';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';

// 1. 引入钩子
import { useTranslation } from 'react-i18next';

// 引入 Antd 语言包
import zhCN from 'antd/locale/zh_CN';
import enUS from 'antd/locale/en_US';

const { Header, Sider, Content } = Layout;

const MainLayout = () => {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { token } = theme.useToken();
  
  // 2. 使用翻译钩子
  const { t, i18n } = useTranslation();

  // 响应式
  React.useEffect(() => {
    const handleResize = () => {
      setCollapsed(window.innerWidth < 1281);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // 3. 菜单项配置 (label 改为 t('menu.xxx'))
  const items = [
    { key: '/identity', icon: <UserOutlined />, label: t('menu.identity') },
    {
      key: '/apps',
      icon: <AppstoreOutlined />,
      label: t('menu.apps'),
      children: [
        { key: '/apps/list', label: t('menu.appList') },
        { key: '/apps/policy', label: t('menu.appPolicy') },
      ],
    },
    { key: '/gateway', icon: <GatewayOutlined />, label: t('menu.gateway') },
    { key: '/connectors', icon: <ApiOutlined />, label: t('menu.connectors') },
    { key: '/browsers', icon: <LaptopOutlined />, label: t('menu.browsers') },
    { key: '/analytics', icon: <BarChartOutlined />, label: t('menu.analytics') },
    { 
      key: '/logs', 
      icon: <FileTextOutlined />, 
      label: t('menu.logs'),
      children: [
        { key: '/logs/access', label: t('menu.accessLogs') },     // 访问日志
        { key: '/logs/operation', label: t('menu.operationLogs') }, // 操作日志
        { key: '/logs/login', label: t('menu.loginLogs') },       // 用户登录日志
        { key: '/logs/admin', label: t('menu.adminLogs') },       // 管理员日志
        { key: '/logs/open', label: t('menu.openLogs') },         // 开放平台日志
      ]
    },
    { key: '/openapi', icon: <GlobalOutlined />, label: t('menu.openapi') },
    // 修改：设置菜单改为父级菜单
    { 
      key: '/settings', 
      icon: <SettingOutlined />, 
      label: t('menu.settings'),
      children: [
        { key: '/settings/system', label: '系统设置' }, // 包含认证安全、消息通道等
        { key: '/settings/enterprise', label: '企业信息' },
        { key: '/settings/netdisk', label: '企业网盘' },
        { key: '/settings/models', label: '模型设置' },
        { key: '/settings/permissions', label: '权限管理' },
      ]
    },
  ];

  const userMenuProps = {
    items: [
      { key: '1', label: t('menu.profile') },
      { 
        key: '2', 
        label: t('menu.logout'), 
        icon: <LogoutOutlined />, 
        danger: true,
        onClick: () => {
          message.loading('Exiting...', 1).then(() => {
            navigate('/login');
          });
        }
      },
    ],
  };

  // 4. 切换语言逻辑
  const handleLangClick = (lang) => {
    i18n.changeLanguage(lang); // 核心切换方法
    message.info(lang === 'zh' ? '已切换至中文' : 'Switched to English');
  };

  const langMenuProps = {
    items: [
      { key: 'zh', label: '中文 (简体)', onClick: () => handleLangClick('zh') },
      { key: 'en', label: 'English', onClick: () => handleLangClick('en') },
    ],
  };

  return (
    // 5. 根据 i18n.language 动态设置 Antd 组件语言
    <ConfigProvider locale={i18n.language === 'zh' ? zhCN : enUS}>
      <Layout style={{ minHeight: '100vh' }}>
        <Sider collapsible collapsed={collapsed} onCollapse={setCollapsed} width={220}>
          <div style={{ height: 32, margin: 16, background: 'rgba(255, 255, 255, 0.2)', textAlign: 'center', color: '#fff', lineHeight: '32px', overflow: 'hidden', whiteSpace: 'nowrap' }}>
            {collapsed ? 'B' : t('menu.title')}
          </div>
          <Menu
            theme="dark"
            defaultSelectedKeys={['/apps/list']}
            selectedKeys={[location.pathname]}
            defaultOpenKeys={collapsed ? [] : ['/apps']}
            mode="inline"
            items={items}
            onClick={(e) => navigate(e.key)}
          />
        </Sider>
        <Layout>
          <Header style={{ borderBottom: '1px solid #e8e8e8', padding: '0 24px', background: token.colorBgContainer, display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
            <Space size="large">
              <Dropdown menu={langMenuProps}>
                <Button type="text" icon={<TranslationOutlined />}>
                  {i18n.language === 'zh' ? '中文' : 'English'}
                </Button>
              </Dropdown>

              <Dropdown menu={userMenuProps}>
                <Space style={{ cursor: 'pointer' }}>
                  <Avatar icon={<UserOutlined />} />
                  <span>Admin User</span>
                </Space>
              </Dropdown>
            </Space>
          </Header>
          <Content style={{ margin: 0, padding: 0, height: 'calc(100vh - 64px)', overflow: 'hidden' }}>
            <Outlet />
          </Content>
        </Layout>
      </Layout>
    </ConfigProvider>
  );
};

export default MainLayout;