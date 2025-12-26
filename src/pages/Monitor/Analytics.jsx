import React from 'react';
import { Row, Col, Card, Statistic, Progress } from 'antd';

const Analytics = () => (
  <div style={{ padding: 24 }}>
     <Row gutter={24} style={{ marginBottom: 24 }}>
        <Col span={8}><Card><Statistic title="今日活跃用户" value={112893} /></Card></Col>
        <Col span={8}><Card><Statistic title="拦截威胁次数" value={93} valueStyle={{ color: '#cf1322' }} /></Card></Col>
        <Col span={8}><Card><Statistic title="应用访问总量" value={8842} /></Card></Col>
     </Row>
     <Row gutter={24}>
        <Col span={12}>
           <Card title="流量使用情况 (Top 5 应用)">
              <div>HR 管理系统 <Progress percent={80} status="active" /></div>
              <div style={{ marginTop: 16 }}>CRM 系统 <Progress percent={65} status="active" /></div>
              <div style={{ marginTop: 16 }}>Jira <Progress percent={45} /></div>
           </Card>
        </Col>
        <Col span={12}>
            <Card title="安全合规评分">
               <div style={{ textAlign: 'center', padding: 20 }}>
                  <Progress type="dashboard" percent={92} strokeColor="#52c41a" />
                  <div style={{ marginTop: 10 }}>系统运行良好</div>
               </div>
            </Card>
        </Col>
     </Row>
  </div>
);

export default Analytics;