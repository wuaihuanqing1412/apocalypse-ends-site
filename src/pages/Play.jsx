import React from 'react'
import ErosionTrial from '../components/ErosionTrial.jsx'
import { useLang } from '../i18n.jsx'

const SERVER = {
  host: 'aloofbuckle.cn:25567',
  version: '1.20.1',
}

export default function Play() {
  const { lang } = useLang()
  const zh = lang === 'zh'

  return (
    <>
      <header className="page-hero page-hero--compact">
        <div className="page-hero__bg" />
        <div className="wrap page-hero__inner">
          <span className="eyebrow">{zh ? '网页试玩 · 机制切片' : 'WEB PLAY · MECHANIC SLICE'}</span>
          <h1 className="display page-title gold-text">{zh ? '试玩' : 'Play'}</h1>
          <p className="page-lead">
            {zh
              ? '这里不假装完整复现模组。只把一条核心机制做成可玩的切片：终焉侵蚀、使徒抬手、闪避与阶段转换。'
              : 'This is not a full mod client. It is one playable mechanic slice: Finality Erosion, the Apostle wind-up, dodges and a phase change.'}
          </p>
        </div>
      </header>

      <section className="section section--tight">
        <div className="wrap">
          <ErosionTrial />
        </div>
      </section>

      <section className="section section--tight">
        <div className="wrap">
          <div className="play-server">
            <div>
              <span className="eyebrow">{zh ? '完整世界 · 请使用客户端' : 'FULL WORLD · USE THE CLIENT'}</span>
              <h3>{zh ? 'Forge 服务器' : 'Forge server'}</h3>
              <p>
                {zh
                  ? `服务器地址 ${SERVER.host}（Forge ${SERVER.version}）。原网页客户端入口已失效（3jsmc 路径返回 404），暂时请使用 Forge 客户端进入；网页端只保留上面的机制切片。`
                  : `Server ${SERVER.host} (Forge ${SERVER.version}). The previous web client entry is gone (the 3jsmc path returns 404); use a Forge client for now. The browser build keeps only the mechanic slice above.`}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
