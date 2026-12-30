// Cloudflare Pages 全站访问密码（服务端校验，绕不开）
// 账号密码在 Pages 后台「环境变量」里设置，不要写死在代码里
export async function onRequest(context) {
  const { request, env } = context;

  // 后台没配环境变量时，用这里的默认值兜底（上线后建议改成自己的）
  const USER = env.AUTH_USER || "admin";
  const PASS = env.AUTH_PASS || "bc2026";

  const header = request.headers.get("Authorization") || "";

  // 没有带登录信息，弹出浏览器原生登录框
  if (!header.startsWith("Basic ")) {
    return new Response("需要登录后访问", {
      status: 401,
      headers: {
        "WWW-Authenticate": 'Basic realm="文库访问密码"',
      },
    });
  }

  // 解析账号密码
  const decoded = atob(header.slice(6));
  const idx = decoded.indexOf(":");
  const user = decoded.slice(0, idx);
  const pass = decoded.slice(idx + 1);

  // 校验不通过，拒绝访问
  if (user !== USER || pass !== PASS) {
    return new Response("账号或密码错误", { status: 401 });
  }

  // 校验通过，放行静态页面和资源文件
  return env.ASSETS.fetch(request);
}
//（注：内容由AI生成）
