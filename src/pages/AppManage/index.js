import React from 'react';
import MainLayout from '../../layouts/MainLayout';

const AppManage = () => {
  return (
    <MainLayout>
      <div className="app-manage">
        <h1>应用管理</h1>
        <div className="app-list">
          <div className="app-item">
            <h3>浏览器扩展</h3>
            <p>管理已安装的浏览器扩展程序</p>
          </div>
          <div className="app-item">
            <h3>书签管理</h3>
            <p>组织和管理浏览器书签</p>
          </div>
          <div className="app-item">
            <h3>历史记录</h3>
            <p>查看和清除浏览器历史记录</p>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default AppManage;