import { useEffect, useRef } from "react";
import { init as initKzg } from "./legacy/app.js";

/**
 * This component is a 1:1 JSX translation of the original index.html <body>.
 * All real behavior still lives in ./legacy/app.js — we mount the DOM,
 * then call init() once so the original code can wire up listeners and
 * render into the same IDs it has always used.
 *
 * Doing it this way preserves 100% of the dashboard's behavior with zero
 * risk of accidentally porting bugs while still giving us a real
 * Vite + React build pipeline (HMR, npm deps, tree-shaking, hashed assets).
 */
export default function App() {
  const bootedRef = useRef(false);

  useEffect(() => {
    // React.StrictMode double-mounts effects in dev; guard against re-init.
    if (bootedRef.current) return;
    bootedRef.current = true;
    initKzg();
  }, []);

  return (
    <>
      <div className="app-shell">
        <header className="topbar">
          <div className="brand">
            <div className="mark" aria-hidden="true">KZG</div>
            <div>
              <h1>KZG Option House</h1>
              <p>Minute Aggregate Option Report</p>
            </div>
          </div>
          <div className="dateplate">
            <b id="headerDate">--</b>
            <span id="generatedAt">loading</span>
          </div>
          <div className="toolbar" aria-label="工具">
            <button id="goToday" className="button" type="button" title="回到最新交易日">
              <span aria-hidden="true">⌁</span>
              <span data-i18n="today">回到今天</span>
            </button>
            <button id="themeToggle" className="button icon-toggle" type="button" title="切换暗色/亮色">
              <span aria-hidden="true">◐</span>
              <span data-i18n="theme">暗色</span>
            </button>
            <button id="langToggle" className="button icon-toggle" type="button" title="切换中英文导出">
              <span aria-hidden="true">文</span>
              <span data-i18n="language">EN</span>
            </button>
            <button id="downloadReport" className="button primary" type="button" title="导出当前日报 PNG">
              <span aria-hidden="true">↓</span>
              <span data-i18n="export">导出 PNG</span>
            </button>
          </div>
        </header>

        <main>
          <section className="timeboard" aria-label="交易日时间轴">
            <div className="timeboard-copy">
              <h2>交易日时间轴</h2>
              <p>
                <span id="timelineStart">--</span> 至 <span id="timelineEnd">--</span>
              </p>
            </div>
            <button id="prevDay" className="nav-day" type="button" aria-label="前一个交易日">‹</button>
            <div className="timeline-wrap">
              <div id="monthTicks" className="month-ticks"></div>
              <div id="dayBars" className="day-bars"></div>
              <input
                id="timelineRange"
                className="timeline-range"
                type="range"
                min="0"
                max="0"
                defaultValue="0"
                aria-label="选择交易日"
              />
              <div className="timeline-rule">
                <span></span>
              </div>
              <div className="timeline-legend">
                <span>
                  <i className="dot selected"></i>已选交易日 <b id="selectedDateLabel">--</b>
                </span>
                <span>
                  <i className="dot available"></i>有数据
                </span>
                <span>
                  <i className="dot missing"></i>无交易/未落地
                </span>
              </div>
            </div>
            <button id="nextDay" className="nav-day" type="button" aria-label="后一个交易日">›</button>
          </section>

          <section className="metric-rail" aria-label="Market summary">
            <div className="metric lead">
              <span>当前交易日</span>
              <strong id="tradeDate">--</strong>
              <small id="sourceStatus">loading</small>
            </div>
            <div className="metric">
              <span>总期权成交量</span>
              <strong id="totalVol">--</strong>
              <small id="volDelta">contracts</small>
            </div>
            <div className="metric">
              <span id="totalPremiumLabel">权利金成交额</span>
              <strong id="totalPremium">--</strong>
              <small>premium notional</small>
            </div>
            <div className="metric">
              <span>Put/Call 成交量</span>
              <strong id="marketCp">--</strong>
              <small>Call / Put</small>
            </div>
            <div className="metric">
              <span>指数</span>
              <strong id="indexShare">--</strong>
              <small id="indexCp">--</small>
            </div>
            <div className="metric">
              <span>ETF</span>
              <strong id="etfShare">--</strong>
              <small id="etfCp">--</small>
            </div>
            <div className="metric">
              <span>个股</span>
              <strong id="stockShare">--</strong>
              <small id="stockCp">--</small>
            </div>
            <div className="metric">
              <span>数据版本</span>
              <strong id="rowCount">--</strong>
              <small id="sourcePath">KZG packed</small>
            </div>
          </section>

          <section id="sessionTape" className="session-tape" aria-label="今日读盘总线"></section>

          <section className="workbench">
            <section className="report-stage" aria-label="KZG report canvas">
              <div className="section-head">
                <div>
                  <h2>日报画布</h2>
                  <p>当前画布就是 PNG 导出的内容。</p>
                </div>
              </div>
              <article id="reportCanvas" className="kzg-report"></article>
            </section>

            <aside className="side-rail" aria-label="Daily digest">
              <div className="section-head compact">
                <div>
                  <h2>盘口摘要</h2>
                  <p>按当前交易日同步刷新。</p>
                </div>
              </div>
              <label className="search-wrap">
                <span>筛选标的</span>
                <input id="symbolSearch" type="search" autoComplete="off" placeholder="SPY / NVDA / TSLA" />
              </label>
              <div id="digest" className="digest"></div>
              <div className="mini-table">
                <div className="mini-head">
                  <b>个股 Top25</b>
                  <span>成交量排序</span>
                </div>
                <table id="stockTable"></table>
              </div>
              <div id="sideIntel" className="side-intel"></div>
            </aside>
          </section>

          <section className="analysis-grid">
            <section className="panel trend-panel">
              <div className="section-head">
                <div>
                  <h2 id="trendTitle">成交额走势</h2>
                  <p id="trendSub">最近交易日节奏，热/冷由成交变化决定。</p>
                </div>
                <div className="range-tabs" aria-label="趋势窗口">
                  <button type="button" data-window="30">30D</button>
                  <button type="button" data-window="90" className="active">90D</button>
                  <button type="button" data-window="252">1Y</button>
                  <button type="button" data-window="all">ALL</button>
                </div>
              </div>
              <div id="trendChart" className="trend-chart"></div>
            </section>

            <section className="panel signal-panel">
              <div className="section-head">
                <div>
                  <h2 id="signalTitle">市场结构情报</h2>
                  <p id="signalSub">把成交、权利金、CP、开收盘节奏压成一张读盘卡。</p>
                </div>
              </div>
              <div id="signalBoard" className="signal-board"></div>
            </section>

            <section className="panel regime-panel">
              <div className="section-head">
                <div>
                  <h2 id="regimeTitle">交易日温度带</h2>
                  <p id="regimeSub">最近 120 个交易日的热冷切换。</p>
                </div>
              </div>
              <div id="regimeMap" className="regime-map"></div>
            </section>

            <section className="panel heatmap-panel">
              <div className="section-head">
                <div>
                  <h2 id="heatmapTitle">分钟聚合成交热力图</h2>
                  <p id="heatmapSub">Top15 标的，单位万张。</p>
                </div>
              </div>
              <div id="heatmapSummary" className="heatmap-summary"></div>
              <div id="heatmapRhythm" className="heatmap-rhythm"></div>
              <div id="heatmapBaton" className="heatmap-baton"></div>
              <div id="heatmap" className="heatmap"></div>
            </section>

            <section className="panel bucket-panel">
              <div className="section-head">
                <div>
                  <h2 id="bucketTitle">日内成交分布</h2>
                  <p id="bucketSub">全市场 30 分钟桶。</p>
                </div>
              </div>
              <div id="bucketProfile" className="bucket-profile"></div>
              <div id="bucketFlow" className="bucket-flow"></div>
              <div id="bucketSignature" className="bucket-signature"></div>
              <div id="bucketRisk" className="bucket-risk"></div>
              <div id="bucketBars" className="bucket-bars"></div>
            </section>

            <section className="panel rotation-panel">
              <div className="section-head">
                <div>
                  <h2 id="rotationTitle">标的轮动扩散</h2>
                  <p id="rotationSub">相对 20 日均量的升温与降温标的。</p>
                </div>
              </div>
              <div id="symbolRotation" className="symbol-rotation"></div>
            </section>

            <section className="panel momentum-panel">
              <div className="section-head">
                <div>
                  <h2 id="momentumTitle">核心标的动量</h2>
                  <p id="momentumSub">悬停标的查看跨日小图。</p>
                </div>
              </div>
              <div id="symbolFocus" className="symbol-focus"></div>
              <div id="symbolMomentum" className="symbol-momentum"></div>
            </section>
          </section>
        </main>
      </div>

      <div id="marketTooltip" className="market-tooltip" hidden></div>

      <div id="bootLoader" className="boot-loader" aria-live="polite">
        <div className="boot-card">
          <strong>KZG Option House</strong>
          <p id="bootMessage">Loading packed dataset…</p>
          <div className="boot-bar">
            <i id="bootBar"></i>
          </div>
        </div>
      </div>
    </>
  );
}
