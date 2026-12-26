import React from 'react'
import { useLang } from '../i18n.jsx'

const LAB = 'http://localhost:5193'

const GROUPS = [
  {
    tag: 'JVM',
    items: [
      ['real.html', '真实 JDK 类', 'Real JDK classes', 'Arrays / Math 直接执行 OpenJDK 17 class'],
      ['list.html', 'ArrayList', 'ArrayList', '构造 / add / size / get，JDK 集合懒加载'],
      ['str.html', 'String / StringBuilder', 'String / StringBuilder', 'compact string 编码与真实拼接'],
      ['exception.html', '异常', 'Exceptions', 'athrow + 异常表 + catch 匹配'],
      ['loader.html', '懒加载', 'Lazy loader', '只给入口类，其余运行时按需加载'],
    ],
  },
  {
    tag: 'REFLECT',
    items: [
      ['generic.html', '泛型签名', 'Generic signatures', 'Signature 属性与 getGenericSuperclass'],
      ['anno.html', '注解', 'Annotations', 'RuntimeVisibleAnnotations 与注解对象'],
      ['inner.html', '内部类', 'Inner classes', 'InnerClasses / getDeclaredClasses'],
      ['unsafe.html', 'Unsafe', 'Unsafe', '绕过构造器、字段偏移写入'],
    ],
  },
  {
    tag: 'ASM / MIXIN',
    items: [
      ['define.html', 'defineClass', 'defineClass', '运行期字节码 → 活类'],
      ['transform.html', '方法体变换', 'Method transform', '42 改成 123'],
      ['node.html', 'Mixin 注入', 'Mixin injection', 'HEAD / RETURN / cancellable'],
      ['srgtest.html', 'SRG 回退', 'SRG fallback', 'hello → m_999_'],
    ],
  },
  {
    tag: 'GL',
    items: [
      ['modern.html', '现代 GL 管线', 'Modern GL', 'shader + VBO + drawArrays'],
      ['pngindex.html', 'PNG + 索引', 'PNG + indices', 'PNG 字节解码 + EBO'],
      ['rotate.html', '旋转矩阵', 'Rotation matrix', 'Java Math 计算 mat4'],
    ],
  },
]

export default function Lab() {
  const { lang } = useLang()
  const zh = lang === 'zh'

  return (
    <>
      <header className="page-hero page-hero--compact">
        <div className="page-hero__bg" />
        <div className="wrap page-hero__inner">
          <span className="eyebrow">{zh ? '研究 · 实验室' : 'RESEARCH · LAB'}</span>
          <h1 className="display page-title gold-text">{zh ? '实验室' : 'Laboratory'}</h1>
          <p className="page-lead">
            {zh
              ? '从零实现的 Java 17 解释器、JDK 懒加载、ASM 变换、注解驱动 Mixin 与 Java → LWJGL → WebGL 渲染桥。以下页面需在本地启动实验室服务后访问。'
              : 'A from-scratch Java 17 interpreter, lazy JDK loading, ASM transforms, annotation-driven Mixin, and a Java → LWJGL → WebGL bridge. These pages require the local lab server.'}
          </p>
          <p className="page-lead" style={{ fontSize: 12, color: 'var(--muted)' }}>
            {zh ? '启动：' : 'Run: '}
            <code>python -m http.server 5193 --directory shots/jvm-lab</code>
          </p>
        </div>
      </header>

      <section className="section section--tight">
        <div className="wrap">
          {GROUPS.map((group) => (
            <div key={group.tag} className="lab-group">
              <h3 className="lab-group__title">{group.tag}</h3>
              <div className="lab-grid">
                {group.items.map(([href, zhTitle, enTitle, desc]) => (
                  <a key={href} className="lab-card" href={`${LAB}/${href}`} target="_blank" rel="noopener noreferrer">
                    <b>{zh ? zhTitle : enTitle}</b>
                    <span>{desc}</span>
                  </a>
                ))}
              </div>
            </div>
          ))}
          <p className="lab-note">
            {zh
              ? '实验室服务只监听 127.0.0.1，部署到公网时这些链接不会工作；需要把 JVM/ASM 演示一起打包时再单独处理。'
              : 'The lab server binds to 127.0.0.1 only; these links will not work on the public deployment until the demos are bundled separately.'}
          </p>
        </div>
      </section>
    </>
  )
}
