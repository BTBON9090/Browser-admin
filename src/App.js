import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// 布局与登录
import MainLayout from './layouts/MainLayout';
import Login from './pages/Login/Login'; 

// 应用管理模块
import AppList from './pages/AppManage/AppList';
import AppDetail from './pages/AppManage/AppDetail';
import PolicyFactorList from './pages/AppManage/PolicyFactor/PolicyFactorList';
import PolicyFactorDetail from './pages/AppManage/PolicyFactor/PolicyFactorDetail';

// --- 新增模块引入 ---
import UserList from './pages/Identity/UserList';
import Gateway from './pages/Network/Gateway';
import Connectors from './pages/Network/Connectors';
import Browsers from './pages/Client/Browsers';
import Analytics from './pages/Monitor/Analytics';
import Logs from './pages/Monitor/Logs';
import Settings from './pages/System/Settings';
import OpenAPI from './pages/System/OpenAPI';

// 引入新组件
import SettingsLayout from './pages/System/SettingsLayout';
import SystemConfig from './pages/System/SystemConfig';

// 1. 引入新页面
import OperationLogs from './pages/Monitor/OperationLogs';

// 5. 定义占位组件 (修复报错的关键)
const Placeholder = ({ title }) => (
  <div style={{ padding: 50, textAlign: 'center' }}>
    <h2 style={{ color: '#999' }}>{title} - 页面开发中</h2>
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Navigate to="/apps/list" replace />} />
          
          {/* 应用管理 */}
          <Route path="apps">
             <Route path="list" element={<AppList />} />
             <Route path="create" element={<AppDetail />} />
             <Route path="edit/:id" element={<AppDetail />} />
             <Route path="policy" element={<PolicyFactorList />} />
             <Route path="policy/create" element={<PolicyFactorDetail />} />
             <Route path="policy/edit/:id" element={<PolicyFactorDetail />} />
          </Route>

          {/* 身份管理 */}
          <Route path="identity" element={<UserList />} />

          {/* 网络管理 */}
          <Route path="gateway" element={<Gateway />} />
          <Route path="connectors" element={<Connectors />} />

          {/* 客户端管理 */}
          <Route path="browsers" element={<Browsers />} />

          {/* 监控分析 */}
          <Route path="analytics" element={<Analytics />} />
          <Route path="logs">
    {/* 默认跳转到操作日志 */}
    <Route index element={<Navigate to="/logs/operation" replace />} />
    
    <Route path="access" element={<Placeholder title="访问日志" />} />
    <Route path="operation" element={<OperationLogs />} /> {/* 真实页面 */}
    <Route path="login" element={<Placeholder title="用户登录日志" />} />
    <Route path="admin" element={<Placeholder title="管理员日志" />} />
    <Route path="open" element={<Placeholder title="开放平台日志" />} />
</Route>

          {/* 系统设置 */}
          <Route path="openapi" element={<OpenAPI />} />
          {/* 替换旧的 settings 路由 */}
          <Route path="settings" element={<SettingsLayout />}>
            <Route index element={<Navigate to="/settings/system" replace />} />
            
            {/* 这里对应二级菜单的 key */}
            <Route path="enterprise" element={<Placeholder title="企业信息" />} />
            <Route path="netdisk" element={<Placeholder title="企业网盘设置" />} />
            
            {/* 系统设置 - 认证与安全页面 */}
            <Route path="system" element={<SystemConfig />} />
            
            <Route path="models" element={<Placeholder title="模型设置" />} />
            <Route path="permissions" element={<Placeholder title="权限管理" />} />
            <Route path="upgrade" element={<Placeholder title="系统升级" />} />
          </Route>
          {/* --- 修改：设置模块路由扁平化 --- */}
           {/* 1. 系统设置 (包含认证、消息等 Tab) */}
           <Route path="/settings/system" element={<SystemConfig />} />
           
           {/* 2. 其他设置页面 (占位) */}
           <Route path="/settings/enterprise" element={<Placeholder title="企业信息" />} />
           <Route path="/settings/netdisk" element={<Placeholder title="企业网盘设置" />} />
           <Route path="/settings/models" element={<Placeholder title="模型设置" />} />
           <Route path="/settings/permissions" element={<Placeholder title="权限管理" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;