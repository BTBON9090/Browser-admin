import React, { useState, useEffect } from 'react';
import { 
  Layout, Button, Input, Collapse, Switch, Select, 
  Space, theme, Checkbox, Row, Col, Dropdown, message, 
  Tag, Modal, Tooltip, Empty, Divider
} from 'antd';
import { 
  PlusOutlined, AppstoreOutlined, EditOutlined, 
  DeleteOutlined, CopyOutlined, ReloadOutlined, 
  HolderOutlined, FileProtectOutlined, EyeInvisibleOutlined,
  MoreOutlined, DownOutlined, GlobalOutlined, 
  ApartmentOutlined, CaretDownFilled, SettingOutlined
} from '@ant-design/icons';

const { Sider, Content } = Layout;
const { Panel } = Collapse;

const DataSecurity = () => {
  const { token } = theme.useToken();
  
  // --- 状态管理 ---
  const [selectedKey, setSelectedKey] = useState('general');
  const [exceptionPolicies, setExceptionPolicies] = useState([
    { id: 'ex-1', name: '财务部专用策略', count: 2 },
  ]);

  // 响应式
  const [isVertical, setIsVertical] = useState(false);
  const [isCompactToolbar, setIsCompactToolbar] = useState(false);

  // 开关状态
  const [isMaskingEnabled, setIsMaskingEnabled] = useState(true);
  const [isDownloadEnabled, setIsDownloadEnabled] = useState(true);

  // --- 核心：敏感因子数据 ---
  // 模拟截图中的数据结构
  const [sensitiveFactors, setSensitiveFactors] = useState([
    { id: 1, type: 'special', name: 'name', rule: 'mask' }, // 姓名
    { id: 2, type: 'special', name: 'phone', rule: 'mask' }, // 手机
    { id: 3, type: 'special', name: 'email', rule: 'mask' }, // 邮箱
    { id: 4, type: 'special', name: 'credit_code', rule: 'mask' }, // 统一社会信用代码
    { id: 5, type: 'special', name: null, rule: null }, // 空行示例
    { id: 6, type: 'common', name: 'credit_code', rule: 'mask' }, // 通用-信用代码
    { id: 7, type: 'common', name: 'phone', rule: 'mask' }, // 通用-手机
    { id: 8, type: 'common', name: 'email', rule: 'mask' }, // 通用-邮箱
    { id: 9, type: 'common', name: null, rule: null }, // 空行示例
  ]);


    // 1. 下载管控数据状态 (补充完整)
  const [downloadRules, setDownloadRules] = useState([
    { id: 1, type: 'text', action: 'block' },
    { id: 2, type: 'image', action: 'allow' },
    { id: 3, type: 'video', action: 'netdisk' },
    { id: 4, type: 'audio', action: 'netdisk' },
  ]);

  // --- 响应式监听 ---
  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      setIsVertical(width < 1025);
      setIsCompactToolbar(width < 1350);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // --- 样式辅助 ---
  const LABEL_WIDTH = '120px';
  const labelColProps = isVertical ? { span: 24 } : { flex: LABEL_WIDTH };
  const wrapperColProps = isVertical ? { span: 24 } : { flex: 'auto' };
  const labelStyle = { 
    textAlign: isVertical ? 'left' : 'right', 
    paddingRight: isVertical ? 0 : 16, 
    color: '#666', marginBottom: isVertical ? 8 : 0, 
    fontWeight: 500, lineHeight: '32px'
  };
  const rowStyle = { marginBottom: 24 };

  // --- 交互逻辑 ---
  const handleAddException = () => {
    const newId = `ex-${Date.now()}`;
    setExceptionPolicies([...exceptionPolicies, { id: newId, name: '新建例外策略', count: 0 }]);
    setSelectedKey(newId);
    message.success('已新建例外策略');
  };

  // 添加敏感因子
  const addFactor = (type) => {
    const newId = Date.now();
    // 插入到对应类型的最后，或者列表最后
    setSensitiveFactors(prev => [...prev, { id: newId, type, name: null, rule: null }]);
  };

  const removeFactor = (id) => {
    setSensitiveFactors(prev => prev.filter(item => item.id !== id));
  };

  const currentPolicy = selectedKey === 'general' 
    ? { name: '通用策略', isGeneral: true } 
    : exceptionPolicies.find(p => p.id === selectedKey) || { name: '未知策略' };

  // --- 渲染侧边栏 ---
  const renderSidebar = () => {
    const SidebarItem = ({ id, label, icon, isGeneral = false, count }) => {
      const isSelected = selectedKey === id;
      return (
        <div 
          onClick={() => setSelectedKey(id)}
          style={{
            padding: '10px 16px',
            cursor: 'pointer',
            background: isSelected ? '#e6f7ff' : 'transparent',
            borderRight: isSelected ? '3px solid #1890ff' : '3px solid transparent',
            color: isSelected ? '#1890ff' : '#333',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            transition: 'all 0.3s'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
            <span style={{ marginRight: 10, fontSize: 16 }}>{icon}</span>
            <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{label}</span>
          </div>
          {!isGeneral && <span style={{ fontSize: 12, color: '#999' }}>{isSelected ? <DeleteOutlined /> : count}</span>}
        </div>
      );
    };

    return (
      <div style={{ height: '100%', background: '#fff', borderRight: '1px solid #f0f0f0', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '16px 16px 8px 16px' }}>
          <div style={{ fontSize: 12, color: '#999', marginBottom: 8 }}>全局设置</div>
          <SidebarItem id="general" label="通用策略" icon={<GlobalOutlined />} isGeneral />
        </div>
        <div style={{ height: 1, background: '#f0f0f0', margin: '8px 16px' }} />
        <div style={{ flex: 1, overflowY: 'auto', padding: '8px 0' }}>
          <div style={{ padding: '0 16px 8px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 12, color: '#999' }}>例外策略 ({exceptionPolicies.length})</span>
            <Tooltip title="新建例外策略"><Button type="text" size="small" icon={<PlusOutlined />} onClick={handleAddException} /></Tooltip>
          </div>
          {exceptionPolicies.map(p => <SidebarItem key={p.id} id={p.id} label={p.name} icon={<ApartmentOutlined />} count={p.count} />)}
        </div>
      </div>
    );
  };

  const genExtra = () => (
    <Space onClick={(e) => e.stopPropagation()}>
      <Button size="small" icon={<ReloadOutlined />}>恢复默认</Button>
      <Button size="small" icon={<CopyOutlined />}>保存为模板</Button>
    </Space>
  );

  // ... 其他状态



  // 2. 添加下载规则方法
  const addDownloadRule = () => {
    setDownloadRules(prev => [...prev, { id: Date.now(), type: null, action: null }]);
  };

  // 3. 删除下载规则方法
  const removeDownloadRule = (id) => {
    setDownloadRules(prev => prev.filter(r => r.id !== id));
  };

  return (
    <Layout style={{ background: '#fff', height: '100%', minHeight: 600 }}>
      <Sider width={240} theme="light" style={{ borderRight: '1px solid #f0f0f0' }}>{renderSidebar()}</Sider>
      <Content style={{ padding: 24, overflowY: 'auto', overflowX: 'auto' }}>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20, minWidth: 400 }}>
           <div style={{ display: 'flex', alignItems: 'center', fontSize: 18, fontWeight: 500 }}>
              {currentPolicy.name} 
              {currentPolicy.isGeneral ? <Tag color="blue" style={{ marginLeft: 8 }}>系统默认</Tag> : <EditOutlined style={{ fontSize: 14, marginLeft: 8, color: '#999' }} />}
           </div>
           <Button type="primary" icon={<PlusOutlined />} ghost>新增路径规则</Button>
        </div>

        {/* 适用对象 (仅例外策略显示) */}
        {!currentPolicy.isGeneral && (
          <div style={{ marginBottom: 24, padding: '12px 16px', background: '#fffbe6', border: '1px solid #ffe58f', borderRadius: 4, fontSize: 14, minWidth: 400 }}>
              <div style={{ display: 'flex', alignItems: 'flex-start' }}>
                <span style={{ color: '#faad14', marginRight: 8, marginTop: 2 }}><SettingOutlined /></span>
                <div style={{ flex: 1 }}>
                  <div><span style={{ fontWeight: 500 }}>适用对象：</span>已选择 研发部、财务部 等 2 个部门 <Button type="link" size="small">修改范围</Button></div>
                </div>
              </div>
          </div>
        )}

        <Collapse defaultActiveKey={['1']} expandIconPosition="start" style={{ background: 'transparent', border: 'none', minWidth: 400 }}>
          <Panel header={<span style={{ fontWeight: 500 }}>路径规则 01：https://oa.company.com</span>} key="1" extra={genExtra()} style={{ background: '#fff', marginBottom: 16, border: '1px solid #d9d9d9', borderRadius: 4 }}>
             <div style={{ maxWidth: 800, minWidth: 400, margin: '0 auto' }}>
                
                {/* 1. 匹配路径 */}
                <Row style={rowStyle} align={isVertical ? 'top' : 'middle'}>
                    <Col {...labelColProps} style={labelStyle}>匹配路径</Col>
                    <Col {...wrapperColProps}>
                        <div style={{ color: '#999', marginBottom: 4 }}>https://snowtech.com.cn/443/</div>
                        <Input placeholder='请输入路径' defaultValue="https://oa.company.com" style={{ background: '#f5f7fa' }} />
                    </Col>
                </Row>

                {/* 2. 复制粘贴 */}
                <Row style={rowStyle} align={isVertical ? 'top' : 'middle'}>
                    <Col {...labelColProps} style={labelStyle}>复制粘贴保护</Col>
                    <Col {...wrapperColProps}>
                        <Select defaultValue="allow_app" style={{ width: '100%' }} options={[{ value: 'allow_app', label: '允许当前应用内复制粘贴' }]} />
                    </Col>
                </Row>

                {/* 3. 数据脱敏 (复刻截图) */}
                <Row style={rowStyle}>
                    <Col {...labelColProps} style={{ ...labelStyle, paddingTop: isVertical ? 0 : 5 }}>数据脱敏</Col>
                    <Col {...wrapperColProps}>
                        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 8 }}>
                            <Switch checked={isMaskingEnabled} onChange={setIsMaskingEnabled} />
                            <span style={{ marginLeft: 8, color: '#999', fontSize: 12 }}>根据配置规则，自动脱敏当前应用路径中的敏感信息</span>
                        </div>
                        
                        {isMaskingEnabled && (
                          <div style={{ border: '1px solid #eee', padding: 24, borderRadius: 4, background: '#fff' }}>
                              
                              <div style={{ marginBottom: 16 }}>
                                <Checkbox>禁用开发者工具</Checkbox>
                              </div>

                              {/* 提示条 */}
                              <div style={{ background: '#f5f5f5', padding: '12px', fontSize: 12, color: '#666', marginBottom: 20, borderRadius: 4, lineHeight: '20px' }}>
                                  <ul style={{ paddingLeft: 16, margin: 0 }}>
                                    <li>当多处敏感因子同时出现时，仅脱敏优先级最高的敏感因子，专用敏感因子优先级最高；</li>
                                    <li>拖动表格行可调整敏感因子优先级。</li>
                                  </ul>
                              </div>

                              {/* 双按钮：专用/通用 */}
                              <Row gutter={16} style={{ marginBottom: 20 }}>
                                  <Col span={12}>
                                      <Button block style={{ color: '#722ed1', borderColor: '#722ed1', height: 40, borderStyle: 'solid' }} icon={<PlusOutlined />} onClick={() => addFactor('special')}>
                                          新增专用敏感因子
                                      </Button>
                                  </Col>
                                  <Col span={12}>
                                      <Button block style={{ color: '#1677ff', borderColor: '#1677ff', height: 40, borderStyle: 'solid' }} icon={<PlusOutlined />} onClick={() => addFactor('common')}>
                                          新增通用敏感因子
                                      </Button>
                                  </Col>
                              </Row>

                              {/* 因子列表表格 */}
                              <div style={{ border: '1px solid #f0f0f0', borderRadius: 4 }}>
                                  {/* 表头 */}
                                  <div style={{ background: '#fafafa', padding: '12px 16px', borderBottom: '1px solid #f0f0f0', display: 'flex', fontWeight: 500, color: '#333' }}>
                                      <div style={{ width: '30%' }}>类型/优先级</div>
                                      <div style={{ width: '35%' }}>敏感因子名称</div>
                                      <div style={{ flex: 1 }}>脱敏规则</div>
                                      <div style={{ width: 30 }}></div>
                                  </div>
                                  
                                  {/* 列表内容 */}
                                  {sensitiveFactors.map((item, index) => (
                                      <div 
                                        key={item.id} 
                                        style={{ 
                                          display: 'flex', 
                                          alignItems: 'center', 
                                          padding: '12px 16px', 
                                          borderBottom: index !== sensitiveFactors.length -1 ? '1px solid #f0f0f0' : 'none', 
                                          background: '#fff' 
                                        }}
                                      >
                                          {/* Col 1: 拖拽 + 下拉箭头 + Tag */}
                                          <div style={{ width: '30%', display: 'flex', alignItems: 'center' }}>
                                              <HolderOutlined style={{ color: '#ccc', marginRight: 12, cursor: 'move', fontSize: 14 }} />
                                              <CaretDownFilled style={{ color: item.type === 'special' ? '#722ed1' : '#1677ff', marginRight: 12, fontSize: 10 }} />
                                              {item.type === 'special' ? (
                                                  <Tag bordered={false} style={{ color: '#722ed1', background: '#f9f0ff', border: '1px solid #d3adf7', marginRight: 0 }}>
                                                      <Space size={4}><EyeInvisibleOutlined /> 专用</Space>
                                                  </Tag>
                                              ) : (
                                                  <Tag bordered={false} style={{ color: '#1677ff', background: '#e6f7ff', border: '1px solid #91caff', marginRight: 0 }}>
                                                       <Space size={4}><FileProtectOutlined /> 通用</Space>
                                                  </Tag>
                                              )}
                                          </div>
                                          
                                          {/* Col 2: 名称选择 */}
                                          <div style={{ width: '35%', paddingRight: 24 }}>
                                              <Select 
                                                  variant="borderless" 
                                                  placeholder="选择敏感因子" 
                                                  defaultValue={item.name}
                                                  style={{ width: '100%', color: item.name ? '#333' : '#ccc' }}
                                                  options={[
                                                      { value: 'name', label: '姓名' },
                                                      { value: 'phone', label: '手机号码' },
                                                      { value: 'email', label: '邮箱' },
                                                      { value: 'credit_code', label: '统一社会信用代码' }
                                                  ]}
                                                  suffixIcon={<CaretDownFilled style={{ color: '#ccc', fontSize: 10 }} />}
                                              />
                                          </div>
                                          
                                          {/* Col 3: 规则选择 */}
                                          <div style={{ flex: 1 }}>
                                              <Select 
                                                  variant="borderless" 
                                                  placeholder="选择脱敏方式" 
                                                  defaultValue={item.rule}
                                                  style={{ width: '100%' }}
                                                  options={[
                                                      { value: 'mask', label: '字符遮罩' },
                                                      { value: 'hash', label: '哈希脱敏' }
                                                  ]}
                                                  suffixIcon={<CaretDownFilled style={{ color: '#ccc', fontSize: 10 }} />}
                                              />
                                          </div>
                                          
                                          {/* Col 4: 删除 */}
                                          <div style={{ width: 30, textAlign: 'right' }}>
                                              <DeleteOutlined 
                                                  style={{ color: '#999', cursor: 'pointer' }} 
                                                  onClick={() => removeFactor(item.id)}
                                              />
                                          </div>
                                      </div>
                                  ))}
                              </div>

                          </div>
                        )}
                    </Col>
                </Row>

                {/* 4. 下载管控 (修复补全版) */}
                <Row style={rowStyle}>
                    <Col {...labelColProps} style={{ ...labelStyle, paddingTop: isVertical ? 0 : 5 }}>下载管控</Col>
                    <Col {...wrapperColProps}>
                        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 8 }}>
                            <Switch checked={isDownloadEnabled} onChange={setIsDownloadEnabled} />
                            <span style={{ marginLeft: 8, color: '#999', fontSize: 12 }}>根据文件类型，自定义企业浏览器文件下载的不同规则</span>
                        </div>
                        
                        {isDownloadEnabled && (
                           <div style={{ border: '1px solid #eee', padding: 24, borderRadius: 4, background: '#fff' }}>
                              
                              {/* 头部：标题 + 添加按钮 */}
                              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12, alignItems: 'center' }}>
                                  <div style={{ fontWeight: 500, display: 'flex', alignItems: 'center' }}>
                                    <FileProtectOutlined style={{ marginRight: 6 }} /> 下载规则
                                  </div>
                                  <Button 
                                    size="small" 
                                    icon={<PlusOutlined />} 
                                    style={{ color: '#1677ff', borderColor: '#1677ff' }} 
                                    onClick={addDownloadRule}
                                  >
                                    添加
                                  </Button>
                              </div>

                              {/* 规则列表 */}
                              <div style={{ border: '1px solid #f0f0f0', borderRadius: 4 }}>
                                  {downloadRules.map((item, index) => (
                                      <div 
                                        key={item.id} 
                                        style={{ 
                                          display: 'flex', 
                                          alignItems: 'center', 
                                          padding: '12px 16px', 
                                          borderBottom: index !== downloadRules.length - 1 ? '1px solid #f0f0f0' : 'none', 
                                          background: '#fff' 
                                        }}
                                      >
                                          {/* Col 1: 箭头图标 */}
                                          <div style={{ width: 30, color: '#ccc' }}>
                                            <CaretDownFilled style={{ fontSize: 10 }} />
                                          </div>
                                          
                                          {/* Col 2: 文件类型选择 */}
                                          <div style={{ flex: 1 }}>
                                              <Select 
                                                variant="borderless"
                                                placeholder="选择文件类型"
                                                defaultValue={item.type}
                                                style={{ width: '100%', color: item.type ? '#333' : '#ccc' }}
                                                options={[
                                                  { value: 'text', label: '文本' },
                                                  { value: 'image', label: '图片' },
                                                  { value: 'video', label: '视频' },
                                                  { value: 'audio', label: '音频' },
                                                ]}
                                              />
                                          </div>

                                          {/* Col 3: 动作选择 */}
                                          <div style={{ width: 180, textAlign: 'right', paddingRight: 24 }}>
                                              <Select 
                                                variant="borderless"
                                                placeholder="选择下载规则"
                                                defaultValue={item.action}
                                                style={{ width: '100%', textAlign: 'right' }}
                                                options={[
                                                  { value: 'block', label: '禁止下载' },
                                                  { value: 'allow', label: '允许下载' },
                                                  { value: 'netdisk', label: <b>转存到【网盘】</b> }, // 支持 JSX Label
                                                ]}
                                              />
                                          </div>

                                          {/* Col 4: 删除按钮 */}
                                          <div style={{ width: 30, textAlign: 'right' }}>
                                              <DeleteOutlined 
                                                style={{ color: '#999', cursor: 'pointer' }} 
                                                onClick={() => removeDownloadRule(item.id)} 
                                              />
                                          </div>
                                      </div>
                                  ))}
                                  
                                  {/* 空状态占位 (可选，当列表为空时显示) */}
                                  {downloadRules.length === 0 && (
                                    <div style={{ padding: 20, textAlign: 'center', color: '#ccc', fontSize: 12 }}>
                                      暂无规则，请点击右上角添加
                                    </div>
                                  )}
                              </div>
                           </div>
                        )}
                    </Col>
                </Row>
             </div>
          </Panel>
        </Collapse>
      </Content>
    </Layout>
  );
};

export default DataSecurity;