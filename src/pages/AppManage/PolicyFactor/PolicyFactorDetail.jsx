import React, { useState, useEffect } from 'react';
import { 
  Form, Input, Radio, Select, Button, Row, Col, 
  Checkbox, InputNumber, Space, Layout, Breadcrumb 
} from 'antd';
// 修复点：添加 SearchOutlined
import { SearchOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
// 1. 引入钩子
import { useTranslation } from 'react-i18next';

const { TextArea } = Input;
const { Content } = Layout;

const PolicyFactorDetail = () => {
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [isVertical, setIsVertical] = useState(false);
  // 2. 获取 t 方法
  const { t } = useTranslation();

  // 监听屏幕宽度，控制响应式布局
  useEffect(() => {
    const handleResize = () => {
      setIsVertical(window.innerWidth < 1025);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // 统一的 Label 布局逻辑
  const formLayout = isVertical 
    ? { layout: 'vertical' } 
    : { layout: 'horizontal', labelCol: { span: 6 }, wrapperCol: { span: 18 } };

  // 预览区组件
  const PreviewPanel = () => (
    <div style={{ 
      background: '#fff', 
      padding: 24, 
      borderLeft: '1px solid #f0f0f0', 
      height: '100%',
      display: 'flex',
      flexDirection: 'column'
    }}>
      <h3 style={{ fontSize: 16, fontWeight: 500, marginBottom: 16 }}>{t('policy.detail.previewTitle')}</h3>
      
      <div style={{ marginBottom: 24 }}>
        <div style={{ marginBottom: 8, color: '#666' }}>{t('policy.detail.testText')}</div>
        <TextArea 
          rows={4} 
          placeholder={t('policy.detail.testTextPlaceholder')} 
          defaultValue={t('policy.detail.testTextDefault')}
          style={{ background: '#f5f5f5', border: 'none', resize: 'none' }} 
        />
      </div>

      <div>
        <div style={{ marginBottom: 8, color: '#666' }}>{t('policy.detail.previewResult')}</div>
        <div style={{ 
          height: 150, 
          background: '#fff', 
          border: '1px solid #d9d9d9', 
          borderRadius: 4, 
          padding: '8px 12px',
          color: '#999'
        }}>
          {t('policy.detail.previewPlaceholder')}
        </div>
      </div>
    </div>
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', background: '#fff' }}>
      
      {/* 1. 顶部标题栏 */}
      <div style={{ padding: '16px 24px', borderBottom: '1px solid #f0f0f0', flexShrink: 0 }}>
         <h2 style={{ fontSize: 18, margin: 0 }}>{t('policy.title')}</h2>
      </div>

      {/* 2. 中间滚动区域 (左右分栏) */}
      <div style={{ flex: 1, overflow: 'hidden', display: 'flex' }}>
        
        {/* 左侧：表单区 */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '24px 0' }}>
           <div style={{ maxWidth: 800, minWidth: 400, margin: '0 auto', padding: '0 24px' }}>
              <Form
                form={form}
                {...formLayout}
                initialValues={{
                   scope: 'special',
                   method: 'keyword',
                   maskType: 'replace',
                   position: 'both_ends', // 默认选中截图2的样子
                   special_before: 'replace',
                   special_after: 'replace',
                   both_first: 99,
                   both_last: 99,
                   both_keep: 3
                }}
                colon={false}
              >
                <Form.Item label={t('policy.detail.name')} name="name" rules={[{ required: true }]}>
                   <Input placeholder={t('policy.detail.namePlaceholder')} suffix={<span style={{color:'#ccc'}}>0/30</span>} />
                </Form.Item>

                <Form.Item label={t('policy.detail.scope')} name="scope" rules={[{ required: true }]}>
                   <Radio.Group>
                      <Radio value="common">{t('policy.detail.common')}</Radio>
                      <Radio value="special">{t('policy.detail.special')}</Radio>
                   </Radio.Group>
                </Form.Item>

                <Form.Item label={t('policy.detail.method')} name="method">
                   <Radio.Group>
                      <Radio value="regex">{t('policy.detail.regularExpression')}</Radio>
                      <Radio value="keyword">{t('policy.detail.keyword')}</Radio>
                   </Radio.Group>
                </Form.Item>

                <Form.Item label={t('policy.detail.selectApp')} name="app">
                   <Input placeholder={t('policy.detail.appSearchPlaceholder')} suffix={<SearchOutlined />} style={{ background: '#f5f5f5', border:'none' }} />
                </Form.Item>

                <Form.Item label={t('policy.detail.selectElement')}>
                   <div style={{ background: '#f5f5f5', padding: 12, borderRadius: 4, fontFamily: 'monospace', fontSize: 12, color: '#666' }}>
                      {`{
  "attributes": {
    "hasChildren": true,     // 该元素有子元素
    "parentTagName": "div",  // 父元素是div标签
`}
                   </div>
                   <div style={{ textAlign: 'right', marginTop: 4 }}>
                      <a style={{ fontSize: 12 }} href="#!">{t('policy.detail.viewModifyLink')}</a>
                   </div>
                </Form.Item>

                <Form.Item label={t('policy.detail.matchPath')} name="path">
                   <Input placeholder="/userinfo" style={{ background: '#f5f5f5', border:'none' }} />
                </Form.Item>

                <Form.Item label={t('policy.detail.desc')} name="desc">
                   <TextArea rows={4} placeholder={t('policy.detail.descriptionPlaceholder')} style={{ background: '#f5f5f5', border:'none', resize:'none' }} />
                   <div style={{ textAlign: 'right', color:'#ccc', fontSize: 12 }}>0/50</div>
                </Form.Item>

                <Form.Item label={t('policy.detail.maskType')} name="maskType" rules={[{ required: true }]}>
                   <Radio.Group>
                      <Radio value="replace">{t('policy.detail.characterReplacement')} <span style={{ color:'#999', fontSize:12 }}>{t('policy.detail.exampleReplacement')}</span></Radio>
                      <Radio value="mask">{t('policy.detail.textMask')} <span style={{ background:'#eee', color:'transparent', borderRadius:2, fontSize:10 }}>{t('policy.detail.text')}</span></Radio>
                   </Radio.Group>
                </Form.Item>

                <Form.Item label={t('policy.detail.maskPosition')} name="position">
                   <Select>
                      <Select.Option value="special">{t('policy.detail.specialCharacter')}</Select.Option>
                      <Select.Option value="both_ends">{t('policy.detail.bothEnds')}</Select.Option>
                   </Select>
                </Form.Item>

                {/* --- 动态子表单区域：使用 Form.Item noStyle dependencies 实现联动 --- */}
                <Form.Item
                  noStyle
                  shouldUpdate={(prev, curr) => prev.position !== curr.position}
                >
                  {({ getFieldValue }) => {
                    const position = getFieldValue('position');
                    
                    // 灰色背景的配置卡片
                    return (
                      <div style={{ 
                        marginLeft: isVertical ? 0 : '25%', // 对应 Label 宽度
                        background: '#f9f9f9', 
                        padding: 16, 
                        borderRadius: 4, 
                        border: '1px solid #eee',
                        marginBottom: 24 
                      }}>
                        <div style={{ fontWeight: 600, marginBottom: 8 }}>{t('policy.detail.previewTitle')}</div>
                        <div style={{ marginBottom: 16, color: '#666' }}>
                           {t('policy.detail.sampleText')}
                        </div>
                        
                        {/* 场景 A: Special Character */}
                        {position === 'special' && (
                          <>
                            <Row gutter={8} style={{ marginBottom: 12 }} align="middle">
                               <Col span={8}>{t('policy.detail.specifySpecialCharacter')}</Col>
                               <Col span={16}><Select defaultValue="@" style={{ width: 100 }} options={[{value:'@',label:'@'}]} /></Col>
                            </Row>
                            
                            <div style={{ marginBottom: 8 }}>{t('policy.detail.beforeSpecialCharacter')}</div>
                            <Form.Item name="special_before" noStyle>
                               <Radio.Group style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                                  <Radio value="keep">{t('policy.detail.keepAllCharacters')}</Radio>
                                  <Radio value="replace_all">{t('policy.detail.replaceAllCharacters')}</Radio>
                                  <div style={{ display: 'flex', alignItems: 'center' }}>
                                     <Radio value="replace">{t('policy.detail.replace')}</Radio>
                                     <InputNumber defaultValue={99} style={{ width: 60, margin: '0 8px' }} />
                                     <span>{t('policy.detail.charactersRange')}</span>
                                  </div>
                               </Radio.Group>
                            </Form.Item>
                            <div style={{ marginLeft: 24, marginTop: 8 }}>
                               <Checkbox checked>{t('policy.detail.keepAtLeast')}</Checkbox>
                               <InputNumber defaultValue={3} style={{ width: 60, margin: '0 8px' }} />
                               <span>{t('policy.detail.characters')}</span>
                            </div>

                            <div style={{ marginBottom: 8, marginTop: 16 }}>{t('policy.detail.afterSpecialCharacter')}</div>
                            {/* 省略 After 的重复结构，逻辑同上 */}
                            <div style={{ color: '#999' }}>{t('policy.detail.sameOptionsAsBefore')}</div>
                          </>
                        )}

                        {/* 场景 B: Both Ends (截图下半部分) */}
                        {position === 'both_ends' && (
                          <>
                             <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
                                <span>{t('policy.detail.replaceFirst')}</span>
                                <Form.Item name="both_first" noStyle><InputNumber style={{ width: 60 }} /></Form.Item>
                                <span>{t('policy.detail.charactersAndLast')}</span>
                                <Form.Item name="both_last" noStyle><InputNumber style={{ width: 60 }} /></Form.Item>
                                <span>{t('policy.detail.characters')}</span>
                             </div>
                             <div style={{ display: 'flex', alignItems: 'center' }}>
                                <Checkbox checked />
                                <span style={{ marginLeft: 8 }}>{t('policy.detail.keepAtLeast')}</span>
                                <Form.Item name="both_keep" noStyle><InputNumber style={{ width: 60, marginLeft: 8 }} /></Form.Item>
                                <span style={{ marginLeft: 8 }}>{t('policy.detail.characters')}</span>
                             </div>
                          </>
                        )}
                      </div>
                    );
                  }}
                </Form.Item>

                <Form.Item label={t('policy.detail.maskPosition')} name="pos2_demo">
                   <Select defaultValue={t('policy.detail.bothEnds')} disabled />
                </Form.Item>

              </Form>
           </div>
        </div>

        {/* 右侧：预览区 (固定宽度 350px，响应式隐藏或堆叠可根据需求加，这里默认展示) */}
        <div style={{ width: 350, flexShrink: 0 }}>
           <PreviewPanel />
        </div>
      </div>

      {/* 3. 底部按钮栏 */}
      <div style={{ padding: '12px 24px', borderTop: '1px solid #e8e8e8', background: '#fff', textAlign: 'left' }}>
         <Space>
            <Button type="primary">{t('common.save')}</Button>
            <Button>{t('common.saveAndContinue')}</Button>
            <Button onClick={() => navigate(-1)}>{t('common.cancel')}</Button>
         </Space>
      </div>

    </div>
  );
};

export default PolicyFactorDetail;