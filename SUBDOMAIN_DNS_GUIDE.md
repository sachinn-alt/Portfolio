# Subdomain & Cloudflare DNS Guide — `iamsachin.tech`

This guide maps **`iamsachin.tech`** as your main Next.js portfolio hub on **Vercel** and routes all project deployments through dedicated **`*.iamsachin.tech`** subdomains managed in **Cloudflare DNS**.

---

## 1. Connect Domain to Cloudflare DNS

1. Sign in to [Cloudflare](https://dash.cloudflare.com/) and **Add a Site** -> `iamsachin.tech` (Free plan).
2. Copy the two Cloudflare nameservers provided by Cloudflare.
3. Open your domain registrar's DNS settings and replace the default nameservers with Cloudflare's nameservers.
4. Once active, open **SSL/TLS -> Overview** in Cloudflare and set encryption mode to **`Full (strict)`**.
   > **Why:** Vercel serves valid HTTPS certificates on every edge endpoint. Setting Cloudflare to *Flexible* causes `ERR_TOO_MANY_REDIRECTS` loops; **Full (strict)** avoids redirect loops completely.

---

## 2. Attach Root Portfolio (`iamsachin.tech`) on Vercel

1. Push this repository (`https://github.com/sachinn-alt/Portfolio`) and import it into **Vercel**.
2. In Vercel Project **Settings -> Domains**, add:
   - `iamsachin.tech`
   - `www.iamsachin.tech`
3. In **Cloudflare -> DNS -> Records**, create:

| Type | Name | Content / Target | Proxy Status |
| :--- | :--- | :--- | :--- |
| `A` | `@` | `76.76.21.21` | DNS Only (Grey) during verification, then Proxied (Orange) |
| `CNAME` | `www` | `cname.vercel-dns.com` | DNS Only (Grey) during verification, then Proxied (Orange) |

---

## 3. Map Project Subdomains (`*.iamsachin.tech`)

For each deployed project:
1. Add the custom subdomain in the target host dashboard (Vercel Project Settings -> Domains, Render Custom Domains, or GitHub Pages Custom Domain).
2. Add the matching `CNAME` record in Cloudflare DNS:

| Subdomain | Project | Target (`CNAME`) | Host Platform |
| :--- | :--- | :--- | :--- |
| `heimdall.iamsachin.tech` | HeimdallCache | `cname.vercel-dns.com` | Vercel Edge + Render |
| `veritas.iamsachin.tech` | VERITAS | `cname.vercel-dns.com` | Vercel (Next.js 14 Cockpit) |
| `omnipitch.iamsachin.tech` | OmniPitch AI | `omnipitch-app-env.eba-ymczziep.ap-south-1.elasticbeanstalk.com` | AWS Elastic Beanstalk |
| `aegis.iamsachin.tech` | AEGIS (ResiliCoast) | `cname.vercel-dns.com` | Vercel |
| `vyapari.iamsachin.tech` | Vyapari Sathi | `cname.vercel-dns.com` | Vercel + Render API |
| `clickforge.iamsachin.tech` | ClickForge | `sachinn-alt.github.io` | GitHub Pages |
| `circlo.iamsachin.tech` | Circlo | `cname.vercel-dns.com` | Vercel |
| `airkin.iamsachin.tech` | AirKin | `cname.vercel-dns.com` | Vercel |
| `isitlegit.iamsachin.tech` | IsItLegit | `sachinn-alt.github.io` | GitHub Pages |
| `eventiq.iamsachin.tech` | EventiQ | `cname.vercel-dns.com` | Vercel |
| `snoozescape.iamsachin.tech` | SnoozeScape | `snoozescape.onrender.com` | Render |
| `fifa.iamsachin.tech` | FIFA 2026 Nexus | `sachinn-alt.github.io` | GitHub Pages |
| `ofrenda.iamsachin.tech` | Ofrenda Digital | `ofrenda-digital.onrender.com` | Render |

> **Verification Tip:** If Vercel or GitHub Pages shows a pending SSL verification check while Cloudflare's Orange Cloud proxy is enabled, temporarily toggle that record to **DNS Only (Grey Cloud)** for ~1 minute so Let's Encrypt validates cleanly, then switch back to **Proxied (Orange Cloud)**.
