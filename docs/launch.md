# Launch runbook (Phase 1)

Nothing here happens without an explicit yes. A teammate makes the GoDaddy changes, working from the exact values that get filled in below before launch.

## Before previews

- [ ] Cloudflare account in the business's name, two-factor sign-in on.
- [ ] GitHub organisation owned by the business, two-factor sign-in required for members.
- [ ] Workers project connected to this repo, so each pull request gets a preview URL.

## Before launch: read-only checks

- [ ] Read every DNS record currently at GoDaddy and copy it below (nothing is lost in the move, especially mail).
- [ ] Note the domain's renewal date and auto-renew setting: ________
- [ ] Note whether the registrar lock is on: ________

| Type | Name | Value | TTL | Keep / change |
| --- | --- | --- | --- | --- |
| | | | | |

## Cloudflare settings

- [ ] Security → Settings → Bot traffic → **AI Crawler and Agent access policies**: Search, Agent and Training all on "Allow" (the default).
- [ ] Bot Preference Sync off, so Cloudflare adds no managed Disallow lines to `robots.txt`.
- [ ] AI Labyrinth off.
- [ ] Redirect rule: `focalenterprises.com/*` → `https://www.focalenterprises.com/$1`, 301, one hop.
- [ ] Always Use HTTPS on.
- [ ] Web Analytics on for `www.focalenterprises.com`. Put the site token in the build's `PUBLIC_CF_BEACON_TOKEN`, and leave Cloudflare's automatic injection off (the CSP only allows the beacon added by the site).

## Launch (teammate at GoDaddy, from exact values)

- [ ] Nameservers → the two Cloudflare nameservers shown for the zone: ________ / ________
- [ ] Mail for `sales@focalenterprises.com` (values from the mailbox provider, once named): MX ________, SPF ________, DKIM ________
- [ ] DMARC: `_dmarc` TXT `v=DMARC1; p=none; rua=mailto:________` (start at `p=none`, tighten after a few weeks of clean reports)
- [ ] Search Console domain verification TXT: ________
- [ ] Registrar lock on; two-factor sign-in on the GoDaddy account.

## After launch

- [ ] Search Console: submit `https://www.focalenterprises.com/sitemap-index.xml`; check the Pages report.
- [ ] Bing Webmaster Tools; IndexNow key file.
- [ ] Uptime monitor alerting the sales mailbox.
- [ ] Real low-cost Android phone on mobile data: tap through every page and send a test enquiry (test details only).
