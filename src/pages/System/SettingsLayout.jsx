import React from 'react';
import { Layout, Menu, theme, Typography } from 'antd';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';

const { Sider, Content } = Layout;
const { Title } = Typography;

const SettingsLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { token } = theme.useToken();

  // 二级菜单配置
  const menuItems = [
    { key: '/settings/enterprise', label: '企业信息' },
    { key: '/settings/netdisk', label: '企业网盘设置' },
    { key: '/settings/system', label: '系统设置' }, // 截图高亮项
    { key: '/settings/models', label: '模型设置' },
    { key: '/settings/permissions', label: '权限管理' },
    { key: '/settings/upgrade', label: '系统升级' },
  ];

  return (
    <Layout style={{ height: '100%', background: '#fff' }}>
      {/* 二级侧边栏 */}
      <Sider 
        width={200} 
        style={{ 
          background: '#f7f8fa', 
          borderRight: '1px solid #f0f0f0',
          height: '100%' 
        }}
      >
        <div style={{ padding: '24px 0 0 24px', marginBottom: 8 }}>
            {/* 这里的标题通常不显示，或显示模块名，视需求而定 */}
        </div>
        <Menu
          mode="inline"
          selectedKeys={[location.pathname]}
          style={{ height: '100%', borderRight: 0, background: 'transparent' }}
          items={menuItems}
          onClick={({ key }) => navigate(key)}
          itemIcon={null} // 纯文字菜单
        />
      </Sider>
      
      {/* 右侧内容容器 */}
      <Content style={{ height: '100%', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        <Outlet />
      </Content>
    </Layout>
  );
};

export default SettingsLayout;