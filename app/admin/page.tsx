import { redirect } from "next/navigation";
import { LogoutButton } from "../components/logout-button";
import { createAdminSupabaseClient, createServerSupabaseClient, hasSupabaseConfig } from "../../lib/supabase/server";

type DailyRecord = { day: string; page_views: number; resume_downloads: number; presentation_downloads: number; scorm_launches: number };

export const dynamic = "force-dynamic";

const chart = { width: 640, height: 250, left: 46, right: 18, top: 20, bottom: 40 };
const chartWidth = chart.width - chart.left - chart.right;
const chartHeight = chart.height - chart.top - chart.bottom;

function formatDate(day: string) {
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "America/Chicago" }).format(new Date(`${day}T12:00:00Z`));
}

function ViewsChart({ records }: { records: DailyRecord[] }) {
  const max = Math.max(...records.map((row) => row.page_views), 1);
  const points = records.map((row, index) => {
    const x = records.length === 1 ? chart.left + chartWidth / 2 : chart.left + (index / (records.length - 1)) * chartWidth;
    const y = chart.top + chartHeight - (row.page_views / max) * chartHeight;
    return { x, y, value: row.page_views, day: row.day };
  });
  const line = points.map((point) => `${point.x},${point.y}`).join(" ");
  const tickIndexes = [...new Set([0, Math.floor((records.length - 1) / 2), Math.max(0, records.length - 1)])];
  return <section className="analytics-chart"><div className="chart-heading"><div><p>Viewing history</p><h2>Website views by date</h2></div><strong>{records.reduce((total, row) => total + row.page_views, 0)}</strong></div><svg viewBox={`0 0 ${chart.width} ${chart.height}`} role="img" aria-labelledby="views-chart-title views-chart-description"><title id="views-chart-title">Website views by date</title><desc id="views-chart-description">A line chart showing daily website views for the recorded date range.</desc><line className="chart-axis" x1={chart.left} x2={chart.left} y1={chart.top} y2={chart.top + chartHeight} /><line className="chart-axis" x1={chart.left} x2={chart.left + chartWidth} y1={chart.top + chartHeight} y2={chart.top + chartHeight} /><line className="chart-gridline" x1={chart.left} x2={chart.left + chartWidth} y1={chart.top} y2={chart.top} /><line className="chart-gridline" x1={chart.left} x2={chart.left + chartWidth} y1={chart.top + chartHeight / 2} y2={chart.top + chartHeight / 2} /><text className="chart-label" x={chart.left - 8} y={chart.top + 4} textAnchor="end">{max}</text><text className="chart-label" x={chart.left - 8} y={chart.top + chartHeight + 4} textAnchor="end">0</text>{line && <polyline className="views-line" points={line} />}{points.map((point) => <g key={point.day}><circle className="views-point" cx={point.x} cy={point.y} r="4" /><title>{`${formatDate(point.day)}: ${point.value} views`}</title></g>)}{tickIndexes.map((index) => points[index] && <text className="chart-label" key={index} x={points[index].x} y={chart.height - 12} textAnchor="middle">{formatDate(points[index].day)}</text>)}</svg></section>;
}

function ActionChart({ resume, presentations, scorm }: { resume: number; presentations: number; scorm: number }) {
  const actions = [{ label: "Resume", value: resume }, { label: "PowerPoint", value: presentations }, { label: "SCORM", value: scorm }];
  const max = Math.max(...actions.map((action) => action.value), 1);
  const barWidth = 98;
  const gap = 62;
  const start = (chart.width - (barWidth * actions.length + gap * (actions.length - 1))) / 2;
  return <section className="analytics-chart"><div className="chart-heading"><div><p>Portfolio actions</p><h2>Opens by format</h2></div><strong>{resume + presentations + scorm}</strong></div><svg viewBox={`0 0 ${chart.width} ${chart.height}`} role="img" aria-labelledby="actions-chart-title actions-chart-description"><title id="actions-chart-title">Portfolio opens by format</title><desc id="actions-chart-description">A bar chart comparing résumé opens, PowerPoint opens, and SCORM launches.</desc><line className="chart-axis" x1={chart.left} x2={chart.left} y1={chart.top} y2={chart.top + chartHeight} /><line className="chart-axis" x1={chart.left} x2={chart.left + chartWidth} y1={chart.top + chartHeight} y2={chart.top + chartHeight} /><line className="chart-gridline" x1={chart.left} x2={chart.left + chartWidth} y1={chart.top} y2={chart.top} /><text className="chart-label" x={chart.left - 8} y={chart.top + 4} textAnchor="end">{max}</text>{actions.map((action, index) => { const height = (action.value / max) * chartHeight; const x = start + index * (barWidth + gap); const y = chart.top + chartHeight - height; return <g key={action.label}><rect className="action-bar" x={x} y={y} width={barWidth} height={height} /><text className="chart-value" x={x + barWidth / 2} y={Math.max(chart.top + 14, y - 8)} textAnchor="middle">{action.value}</text><text className="chart-label" x={x + barWidth / 2} y={chart.height - 12} textAnchor="middle">{action.label}</text><title>{`${action.label}: ${action.value}`}</title></g>; })}</svg></section>;
}

function ResumeRatioChart({ views, resume }: { views: number; resume: number }) {
  const rate = views ? Math.min(resume / views, 1) : 0;
  return <section className="analytics-chart ratio-chart"><div className="chart-heading"><div><p>Résumé engagement</p><h2>Résumé clicks / site views</h2></div><strong>{Math.round(rate * 100)}%</strong></div><div className="ratio-content"><svg viewBox="0 0 180 180" role="img" aria-labelledby="ratio-chart-title ratio-chart-description"><title id="ratio-chart-title">Résumé click to website view ratio</title><desc id="ratio-chart-description">{`${resume} résumé clicks from ${views} site views, a ${Math.round(rate * 100)} percent ratio.`}</desc><circle className="ratio-track" cx="90" cy="90" r="66" /><circle className="ratio-progress" cx="90" cy="90" r="66" pathLength="100" strokeDasharray={`${rate * 100} 100`} /><text className="ratio-number" x="90" y="87" textAnchor="middle">{Math.round(rate * 100)}%</text><text className="ratio-label" x="90" y="108" textAnchor="middle">open rate</text></svg><div><p><strong>{resume}</strong> résumé opens</p><p><strong>{views}</strong> total site views</p><span>Measures how often a view leads to a résumé click.</span></div></div></section>;
}

export default async function AdminPage() {
  if (!hasSupabaseConfig) return <main className="admin-shell"><section className="admin-login"><p>Private analytics</p><h1>Setup required</h1><p>Add the values from <code>.env.example</code>, run <code>supabase/analytics.sql</code> in the Supabase SQL Editor, and return here.</p></section></main>;
  const auth = await createServerSupabaseClient();
  const { data: { user } } = await auth.auth.getUser();
  const owner = process.env.ADMIN_EMAIL?.toLowerCase();
  if (!user) redirect("/admin/login");
  if (!owner || user.email?.toLowerCase() !== owner) redirect("/");

  const { data } = await createAdminSupabaseClient().from("analytics_daily").select("day,page_views,resume_downloads,presentation_downloads,scorm_launches").order("day", { ascending: false }).limit(90);
  const records = (data ?? []) as DailyRecord[];
  const timeline = [...records].reverse();
  const totals = records.reduce((result, row) => ({ views: result.views + row.page_views, resume: result.resume + row.resume_downloads, presentations: result.presentations + row.presentation_downloads, scorm: result.scorm + row.scorm_launches }), { views: 0, resume: 0, presentations: 0, scorm: 0 });

  return <main className="admin-shell"><section className="admin-dashboard"><header><div><p>Private analytics</p><h1>Portfolio summary</h1></div><LogoutButton /></header><div className="kpi-grid"><article><span>Views</span><strong>{totals.views}</strong></article><article><span>Resume opens</span><strong>{totals.resume}</strong></article><article><span>Presentation opens</span><strong>{totals.presentations}</strong></article><article><span>SCORM launches</span><strong>{totals.scorm}</strong></article></div><div className="chart-grid"><ViewsChart records={timeline} /><ActionChart resume={totals.resume} presentations={totals.presentations} scorm={totals.scorm} /><ResumeRatioChart views={totals.views} resume={totals.resume} /></div><section className="daily-table"><h2>Daily activity</h2><div className="daily-table-scroll"><table><thead><tr><th>Date</th><th>Views</th><th>Resume</th><th>Presentation</th><th>SCORM</th></tr></thead><tbody>{records.length ? records.map((row) => <tr key={row.day}><td>{new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "America/Chicago" }).format(new Date(`${row.day}T12:00:00Z`))}</td><td>{row.page_views}</td><td>{row.resume_downloads}</td><td>{row.presentation_downloads}</td><td>{row.scorm_launches}</td></tr>) : <tr><td colSpan={5}>No activity has been recorded yet.</td></tr>}</tbody></table></div></section></section></main>;
}
