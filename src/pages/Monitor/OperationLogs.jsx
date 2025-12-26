import React from 'react';
import { 
  Table, Input, Select, Button, DatePicker, Space, Tag, 
  Row, Col, Tabs, Image, Descriptions, Tooltip, Card, 
  Typography, Avatar, theme, Divider 
} from 'antd';
// 修复点：将所有图标（包括之前漏掉的 PlusOutlined, MinusOutlined）都在这里统一引入
import { 
  SearchOutlined, ReloadOutlined, CopyOutlined, 
  UserOutlined, GlobalOutlined, LinkOutlined,
  FileTextOutlined, PictureOutlined, ApiOutlined,
  SafetyCertificateOutlined, PlusOutlined, MinusOutlined
} from '@ant-design/icons';
import { useTranslation } from 'react-i18next';

const { RangePicker } = DatePicker;
const { Paragraph, Text } = Typography;

const OperationLogs = () => {
  const { t } = useTranslation();
  const { token } = theme.useToken();

  // --- 1. 模拟数据 ---
  const dataSource = [
    { 
      key: '1', 
      time: '2024-10-01 10:25:58', 
      user: { name: '韩立', id: 'hanli003', avatar: 'https://api.dicebear.com/7.x/miniavs/svg?seed=1' }, 
      ip: { addr: '114.96.203.50', loc: '雪诺科技' },
      app: '雪诺科技',
      page: '首页',
      url: 'https://ztna.snowsec.cn:12345/very/long/url/path/example?query=123', 
      action: '复制', 
      result: 'allow',
      detailType: 'text', 
      detailContent: '在《正定古今》的序中，习近平同志写道：“我们有了这本书，就可以更好地鉴古知今...（此处省略长文本）'
    },
    { 
      key: '2', 
      time: '2024-10-01 10:25:55', 
      user: { name: '韩立', id: 'hanli003', avatar: 'https://api.dicebear.com/7.x/miniavs/svg?seed=1' }, 
      ip: { addr: '129.81.170.136', loc: '中国 北京' },
      app: '文件系统',
      page: '资料库',
      url: 'http://ykkofmj.az/cxvb', 
      action: '另存为', 
      result: 'block',
      detailType: 'screenshot',
      filename: '学习手记 | 以历史的纵深感做好今天的工作.html',
      imgUrl: 'https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg'
    },
    { 
      key: '3', 
      time: '2024-10-01 10:24:12', 
      user: { name: '厉飞雨', id: '98461514', avatar: 'https://api.dicebear.com/7.x/miniavs/svg?seed=2' }, 
      ip: { addr: '153.99.212.199', loc: '中国 广州' },
      app: '禅道',
      page: 'API接口',
      url: 'http://pqippfhc.az/ssrmp/api/v1/user/list', 
      action: '接口请求', 
      result: 'allow',
      detailType: 'network', 
    },
    { 
      key: '4', 
      time: '2024-10-01 10:20:05', 
      user: { name: '厉飞雨', id: '98461514', avatar: 'https://api.dicebear.com/7.x/miniavs/svg?seed=2' }, 
      ip: { addr: '253.86.65.160', loc: '公司内网' },
      app: 'CRM系统',
      page: '客户详情',
      url: 'http://gpai.fo/xxnzlijsw', 
      action: '查看敏感数据', 
      result: 'allow',
      detailType: 'sensitive',
      contentType: '手机号码',
      maskContent: 'ADX98565158796415614841315615'
    },
  ];

  // --- 2. 展开行逻辑 ---
  const expandedRowRender = (record) => {
    const detailStyle = { 
        background: '#f8f9fa', 
        padding: '20px 32px', 
        boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.02)'
    };

    const DetailItem = ({ label, value, copyable }) => (
        <div style={{ marginBottom: 8, display: 'flex' }}>
            <span style={{ color: token.colorTextSecondary, width: 80, flexShrink: 0 }}>{label}:</span>
            <span style={{ color: token.colorText }}>
                {copyable ? <Paragraph copyable={{ text: value }} style={{ marginBottom: 0 }}>{value}</Paragraph> : value}
            </span>
        </div>
    );

    if (record.detailType === 'text') {
      return (
        <div style={detailStyle}>
            <Descriptions title={<span><FileTextOutlined /> 操作内容详情</span>} size="small" column={1}>
                <Descriptions.Item label="文本内容">
                    <div style={{ 
                        padding: 12, 
                        background: '#fff', 
                        border: `1px solid ${token.colorBorderSecondary}`,
                        borderRadius: 4,
                        maxHeight: 100,
                        overflowY: 'auto'
                    }}>
                        {record.detailContent}
                    </div>
                </Descriptions.Item>
            </Descriptions>
        </div>
      );
    }

    if (record.detailType === 'screenshot') {
      return (
        <div style={detailStyle}>
            <Descriptions title={<span><PictureOutlined /> 屏幕快照记录</span>} size="small" column={2}>
                <Descriptions.Item label="文件名称">{record.filename}</Descriptions.Item>
                <Descriptions.Item label="操作类型">另存为</Descriptions.Item>
            </Descriptions>
            <Divider style={{ margin: '12px 0' }} />
            <div style={{ display: 'flex', gap: 16 }}>
                <div>
                    <div style={{ marginBottom: 8, color: token.colorTextSecondary }}>取证快照</div>
                    <Image 
                        width={200} 
                        src={record.imgUrl} 
                        style={{ border: '1px solid #eee', borderRadius: 4 }} 
                        placeholder={<div style={{background:'#eee', width: 200, height: 120}} />}
                    />
                </div>
            </div>
        </div>
      );
    }

    if (record.detailType === 'network') {
      return (
        <div style={{ ...detailStyle, padding: '10px 24px' }}>
           <Tabs 
             size="small"
             items={[
               { key: '1', label: 'Response Headers', children: (
                   <div style={{ fontFamily: 'monospace', background: '#fff', padding: 12, borderRadius: 4 }}>
                       <DetailItem label="Server" value="nginx/1.14.0" />
                       <DetailItem label="Status" value="200 OK" />
                       <DetailItem label="X-Trace-ID" value="1752203774eb211208d8dbd66" copyable />
                   </div>
               )},
               { key: '2', label: 'Payload', children: <div style={{ padding: 12, color: '#999' }}>No payload data</div> },
             ]} 
           />
        </div>
      );
    }

    if (record.detailType === 'sensitive') {
      return (
        <div style={detailStyle}>
            <Descriptions title={<span><SafetyCertificateOutlined /> 敏感数据访问详情</span>} size="small" column={2}>
                <Descriptions.Item label="数据类型"><Tag color="orange">{record.contentType}</Tag></Descriptions.Item>
                <Descriptions.Item label="脱敏处理">已脱敏</Descriptions.Item>
                <Descriptions.Item label="原始掩码">
                    <span style={{ fontFamily: 'monospace', background: '#fff', padding: '2px 6px', borderRadius: 2 }}>
                        {record.maskContent}
                    </span>
                </Descriptions.Item>
            </Descriptions>
        </div>
      );
    }

    return null;
  };

  // --- 3. 列定义 ---
  const columns = [
    { 
      title: '时间 / 操作ID', 
      dataIndex: 'time', 
      width: 180,
      render: (t, r) => (
        <div>
            <div style={{ color: token.colorText, fontWeight: 500 }}>{t.split(' ')[1]}</div>
            <div style={{ color: token.colorTextSecondary, fontSize: 12 }}>{t.split(' ')[0]}</div>
        </div>
      )
    },
    { 
      title: '用户', 
      dataIndex: 'user', 
      width: 160,
      render: u => (
        <Space>
           <Avatar src={u.avatar} size="small" icon={<UserOutlined />} style={{ backgroundColor: '#1890ff' }} />
           <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.2 }}>
               <Text strong style={{ fontSize: 13 }}>{u.name}</Text>
               <Text type="secondary" style={{ fontSize: 11 }}>{u.id}</Text>
           </div>
        </Space>
      )
    },
    { 
      title: '来源 IP', 
      dataIndex: 'ip', 
      width: 170,
      render: ip => (
        <Space align="start">
           <GlobalOutlined style={{ marginTop: 3, color: token.colorTextSecondary }} />
           <div>
               <div style={{ fontFamily: 'Monaco, monospace', color: token.colorText }}>{ip.addr}</div>
               <div style={{ color: token.colorTextSecondary, fontSize: 11 }}>{ip.loc}</div>
           </div>
        </Space>
      )
    },
    { title: '应用', dataIndex: 'app', width: 120, render: t => <Tag>{t}</Tag> },
    { 
      title: 'URL', 
      dataIndex: 'url', 
      width: 300, 
      render: (url) => (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Tooltip title={url} placement="topLeft">
                <div style={{ 
                    maxWidth: 240, 
                    whiteSpace: 'nowrap', 
                    overflow: 'hidden', 
                    textOverflow: 'ellipsis',
                    color: token.colorLink,
                    cursor: 'pointer'
                }}>
                    {url}
                </div>
            </Tooltip>
            <Tooltip title="复制链接">
                <Paragraph copyable={{ text: url }} style={{ marginBottom: 0, marginLeft: 8 }} />
            </Tooltip>
        </div>
      )
    },
    { 
      title: '行为', 
      dataIndex: 'action', 
      width: 120,
      render: (t, r) => {
          let icon = <ApiOutlined />;
          if (t === '复制') icon = <CopyOutlined />;
          if (t === '另存为') icon = <FileTextOutlined />;
          return <Space>{icon}<span>{t}</span></Space>;
      }
    },
    { 
      title: '结果', 
      dataIndex: 'result', 
      width: 100,
      fixed: 'right',
      render: (r) => (
        <Tag 
            color={r === 'allow' ? 'success' : 'error'} 
            style={{ borderRadius: 12, padding: '0 10px', border: 'none' }}
        >
          {r === 'allow' ? '允许' : '拦截'}
        </Tag>
      ) 
    },
  ];

  return (
    <div style={{ padding: 24, height: '100%', display: 'flex', flexDirection: 'column' }}>
      
      {/* 顶部筛选栏 */}
      <Card bordered={false} bodyStyle={{ padding: '16px 24px' }} style={{ marginBottom: 16 }}>
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={12} md={6}>
             <div style={{ fontSize: 12, color: token.colorTextSecondary, marginBottom: 4 }}>关键词搜索</div>
             <Input placeholder="姓名 / 应用 / URL / 操作" prefix={<SearchOutlined style={{ color: token.colorTextQuaternary }} />} allowClear />
          </Col>
          <Col xs={24} sm={12} md={6}>
             <div style={{ fontSize: 12, color: token.colorTextSecondary, marginBottom: 4 }}>时间范围</div>
             <RangePicker showTime style={{ width: '100%' }} />
          </Col>
          <Col xs={12} md={4}>
             <div style={{ fontSize: 12, color: token.colorTextSecondary, marginBottom: 4 }}>操作类型</div>
             <Select placeholder="全部" style={{ width: '100%' }} allowClear options={[{value:'copy', label:'复制'}, {value:'download', label:'下载'}]} />
          </Col>
          <Col xs={12} md={4}>
             <div style={{ fontSize: 12, color: token.colorTextSecondary, marginBottom: 4 }}>执行结果</div>
             <Select placeholder="全部" style={{ width: '100%' }} allowClear options={[{value:'allow', label:'允许'}, {value:'block', label:'拦截'}]} />
          </Col>
          <Col xs={24} md={4} style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'flex-end' }}>
             <Space>
               <Button>{t('common.reset')}</Button>
               <Button type="primary" icon={<SearchOutlined />}>{t('common.search')}</Button>
             </Space>
          </Col>
        </Row>
      </Card>

      {/* 表格区域 */}
      <div style={{ background: '#fff', padding: 0, borderRadius: 8, flex: 1, overflow: 'hidden' }}>
          <Table 
            columns={columns} 
            dataSource={dataSource} 
            expandable={{
              expandedRowRender,
              columnWidth: 48,
              expandIcon: ({ expanded, onExpand, record }) => (
                  expanded ? <MinusOutlined onClick={e => onExpand(record, e)} /> : <PlusOutlined onClick={e => onExpand(record, e)} />
              )
            }}
            scroll={{ x: 1300, y: 'calc(100vh - 340px)' }}
            size="middle"
            pagination={{ 
              total: 50, 
              showSizeChanger: true, 
              showTotal: (total) => <span style={{ color: token.colorTextSecondary }}>共 {total} 条记录</span> 
            }}
          />
      </div>
    </div>
  );
};

export default OperationLogs;