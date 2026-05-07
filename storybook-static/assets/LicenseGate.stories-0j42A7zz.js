import{j as e}from"./jsx-runtime-DF2Pcvd1.js";import{L as t,M as p,r as o}from"./LicenseGate-if72Vli8.js";import{C as d,T as n}from"./index-C5dkpOkL.js";import"./index-B2-qRKKC.js";import"./_commonjsHelpers-Cpj98o6Y.js";import"./index-DN3fiAKH.js";import"./Skeleton-CQ2WQoD7.js";import"./context-CQ9yxFki.js";import"./button-DEtbr9LT.js";function c({licenseGateEnabled:l,licenseValidated:i}){o.appStore.licenseGateEnabled=l,o.appStore.setLicenseValidated(i)}const j={title:"Components/LicenseGate",component:t,tags:["autodocs"],decorators:[l=>e.jsx(p,{children:e.jsx("div",{className:"w-[960px] max-w-full",children:e.jsx(l,{})})})]},a={beforeEach:()=>{c({licenseGateEnabled:!0,licenseValidated:!0})},render:()=>e.jsx(t,{children:e.jsxs(d,{className:"rounded-3xl",children:[e.jsx(n.Title,{level:4,children:"业务内容"}),e.jsx(n.Paragraph,{className:"!mb-0",children:"License 已通过时，子内容会正常渲染。"})]})})},r={beforeEach:()=>{c({licenseGateEnabled:!0,licenseValidated:!1})},render:()=>e.jsx(t,{children:e.jsx("div",{children:"这段内容不会显示。"})})},s={beforeEach:()=>{c({licenseGateEnabled:!1,licenseValidated:!1})},render:()=>e.jsx(t,{children:e.jsxs(d,{className:"rounded-3xl",children:[e.jsx(n.Title,{level:4,children:"网关已关闭"}),e.jsx(n.Paragraph,{className:"!mb-0",children:"即使未校验 license，也会直接放行渲染内容。"})]})})};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  beforeEach: () => {
    setStoreState({
      licenseGateEnabled: true,
      licenseValidated: true
    });
  },
  render: () => <LicenseGate>
      <Card className="rounded-3xl">
        <Typography.Title level={4}>业务内容</Typography.Title>
        <Typography.Paragraph className="!mb-0">
          License 已通过时，子内容会正常渲染。
        </Typography.Paragraph>
      </Card>
    </LicenseGate>
}`,...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  beforeEach: () => {
    setStoreState({
      licenseGateEnabled: true,
      licenseValidated: false
    });
  },
  render: () => <LicenseGate>
      <div>这段内容不会显示。</div>
    </LicenseGate>
}`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  beforeEach: () => {
    setStoreState({
      licenseGateEnabled: false,
      licenseValidated: false
    });
  },
  render: () => <LicenseGate>
      <Card className="rounded-3xl">
        <Typography.Title level={4}>网关已关闭</Typography.Title>
        <Typography.Paragraph className="!mb-0">
          即使未校验 license，也会直接放行渲染内容。
        </Typography.Paragraph>
      </Card>
    </LicenseGate>
}`,...s.parameters?.docs?.source}}};const E=["Passed","Blocked","Disabled"];export{r as Blocked,s as Disabled,a as Passed,E as __namedExportsOrder,j as default};
