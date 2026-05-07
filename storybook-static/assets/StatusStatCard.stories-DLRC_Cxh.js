import{j as s}from"./jsx-runtime-DF2Pcvd1.js";import{StatusStatCard as o}from"./StatusStatCard-BCE08_sL.js";import{B as n}from"./button-DEtbr9LT.js";import"./index-B2-qRKKC.js";import"./_commonjsHelpers-Cpj98o6Y.js";import"./Skeleton-CQ2WQoD7.js";import"./index-DN3fiAKH.js";import"./index-C5dkpOkL.js";import"./index-BO-OGOPC.js";import"./useClosable-BHx567yl.js";const x={title:"Components/StatusStatCard",component:o,tags:["autodocs"],args:{title:"活跃用户",value:"12,480",description:"过去 24 小时内有登录行为的用户数量。",trend:"较昨日 +12.4%",status:"success"}},r={},t={args:{title:"接口告警",value:7,description:"当前有 7 个接口在过去 10 分钟内平均耗时偏高。",trend:"较 1 小时前 +3",status:"warning"}},e={args:{title:"失败任务",value:18,description:"定时任务队列中存在连续失败的任务，请优先排查。",trend:"需要立即处理",status:"danger",extra:s.jsx(n,{danger:!0,size:"small",children:"处理"})}},a={args:{title:"数据载入中",value:"--",loading:!0}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    title: '接口告警',
    value: 7,
    description: '当前有 7 个接口在过去 10 分钟内平均耗时偏高。',
    trend: '较 1 小时前 +3',
    status: 'warning'
  }
}`,...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    title: '失败任务',
    value: 18,
    description: '定时任务队列中存在连续失败的任务，请优先排查。',
    trend: '需要立即处理',
    status: 'danger',
    extra: <Button danger size="small">处理</Button>
  }
}`,...e.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    title: '数据载入中',
    value: '--',
    loading: true
  }
}`,...a.parameters?.docs?.source}}};const f=["Default","Warning","Danger","Loading"];export{e as Danger,r as Default,a as Loading,t as Warning,f as __namedExportsOrder,x as default};
