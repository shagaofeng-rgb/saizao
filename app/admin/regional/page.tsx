import Link from "next/link";
import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { SeaDistribution } from "@/components/admin/SeaDistribution";
import { canManageStaff, getAdminSession } from "@/lib/admin-session";
import { getGoogleReporting } from "@/lib/google-reporting";

export const dynamic = "force-dynamic";
const status = {
  not_configured:"待配置 Google 账号或资源",
  not_authorized:"待授权",
  unavailable:"暂时无法读取",
};

function date(value: string | string[] | undefined, fallback: string) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return fallback;
  const parsed = new Date(value+"T00:00:00Z");
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0,10)===value ? value : fallback;
}
export default async function RegionalPage({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}) {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");
  if (!canManageStaff(session.role)) redirect("/admin");
  const params = await searchParams;
  const today = new Date();
  const end = date(params.to,today.toISOString().slice(0,10));
  const first = new Date(end+"T00:00:00Z");
  first.setUTCDate(first.getUTCDate()-27);
  const defaultStart = first.toISOString().slice(0,10);
  const selected = date(params.from,defaultStart);
  const start = selected<=end ? selected : defaultStart;
  const sites = (await Promise.all((["master","sea"] as const).map(async site=>({
    name:site==="master"?"主站":"东南亚站",
    report:await getGoogleReporting(start,end,site),
  }))));
  return <AdminShell>
    <section className="admin-panel">
      <h1>区域站运营</h1>
      <form method="get" className="regional-dates">
        <label>开始日期<input name="from" type="date" defaultValue={start} required /></label>
        <label>结束日期<input name="to" type="date" defaultValue={end} required /></label>
        <button type="submit" className="admin-primary">查看流量</button>
      </form>
      <table className="regional-report">
        <thead><tr><th>站点</th><th>Google 搜索表现</th><th>GA4 网站流量</th></tr></thead>
        <tbody>{sites.map(({name,report})=><tr key={name}>
          <th scope="row">{name}</th>
          <td>{report.searchConsole.state==="ready"?
            <>{report.searchConsole.data.totals.clicks.toLocaleString()} 次点击 · {report.searchConsole.data.totals.impressions.toLocaleString()} 次展示</>:
            status[report.searchConsole.state]}</td>
          <td>{report.analytics.state==="ready"?
            <>{report.analytics.data.users.toLocaleString()} 活跃用户 · {report.analytics.data.sessions.toLocaleString()} 会话 · {report.analytics.data.pageViews.toLocaleString()} 浏览 · {report.analytics.data.keyEvents.toLocaleString()} 关键事件</>:
            status[report.analytics.state]}</td>
        </tr>)}</tbody>
      </table>
    </section>
    <section className="admin-panel">
      <h2>分发到东南亚站</h2>
      <p>选用主站已发布的产品，再审核英、马来、越语文案和该产品的业务联系方式。<Link href="/admin/products/new">上传主站产品</Link></p>
      <SeaDistribution defaultSlug={typeof params.slug==="string"?params.slug:""} />
    </section>
  </AdminShell>;
}
