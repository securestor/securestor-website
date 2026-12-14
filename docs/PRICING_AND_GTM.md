# SecureStor: pricing and go-to-market plan

## 1. Model: open core with a dual license

| Layer | License | Who pays |
|---|---|---|
| Community (core repository, all formats, scanning, SBOM, proxy, OIDC) | AGPL-3.0 | Nobody, free forever |
| Team / Enterprise features (policy gates, SAML/SCIM, HA, replication, compliance reports, long audit retention, AI risk) | Commercial | Companies running it in production |

The AGPL is a strength here. Many companies' legal teams don't allow AGPL software, so the **commercial license on its own is a reason to buy**, before counting any extra features.

**Rule for choosing what goes in which tier:** a feature a *single developer* needs is free; a feature a *manager, security lead or auditor* needs is paid.

## 2. Recommended prices (shown on the site)

| Plan | Price | Why |
|---|---|---|
| **Community** | $0 | Drives adoption, GitHub stars and the top of the funnel. Don't cripple it: scanning and SBOM stay free. |
| **Team** | **$249/mo annual ($2,990/yr)** or $299 month-to-month, up to 25 users, then +$10–12/user | A flat price fits a small team's credit card or budget without a procurement process. It's well below JFrog/Nexus Pro-level pricing, so "switch and save" is an easy pitch. |
| **Enterprise** | **From $15,000/yr**, custom | Anchors the value of HA, air-gap and compliance work. Real deals will land at $20–60k as you add users or regions. |
| Programs | OSS, education and non-profits free; startups 50% off | Cheap marketing, plus logos and case studies. |

Notes:
- **Check competitor list prices before launch.** JFrog, Sonatype Nexus, Cloudsmith and GitLab change their pricing often. Aim to sit at roughly **40–60% of the equivalent JFrog tier**.
- **Annual billing = 2 months free.** This helps cash flow and lowers churn.
- **Don't launch a hosted SaaS price until you actually run SOC 2 audited infrastructure.** Collect a waitlist instead. A managed cloud plan could later be ~$99/mo starter + usage.
- After about 20 paying customers, review the prices. If nobody pushes back on price, raise Team to $349–399.
- Possible later add-ons: Compliance Pack (+$5k/yr) and AI Risk Engine (+$3k/yr). Keep them out of the launch pricing page so it stays simple.

### Rough revenue model
| Year 1 target | Count | ARR |
|---|---|---|
| Team customers | 40 | ~$120k |
| Enterprise customers | 5 | ~$100k |
| **Total** | | **~$220k ARR** |

Assumption: about 1–2% of active self-hosted installs convert to paid. So 40 Team customers needs roughly 2,000–4,000 active installs. **Adoption comes first.**

## 3. What you need before taking money

1. Payment: **Stripe Checkout / Payment Links** for Team (supports the monthly/annual toggle), invoice plus PO for Enterprise. **Lemon Squeezy or Paddle** if you want them to handle VAT/GST as merchant of record (recommended when selling into the EU from day one).
2. A license-key mechanism in the product (signed JWT offline keys work for air-gapped installs).
3. A commercial license agreement, a contributor agreement (CLA or DCO plus copyright assignment, so dual licensing is legally possible) and real Terms/Privacy pages (have a lawyer review them).
4. Set `VITE_CONTACT_ENDPOINT` (Formspree, Basin or HubSpot) in the GitHub Pages build, and make sure `sales@securestor.io` actually receives mail.
5. **Remove or back up the compliance claims.** The site says "SOC2 Type II", "ISO 27001" and "fully SOC 2 Type II compliant" (Hero and FAQ). Unless you hold those audit reports, this is a legal and trust risk. Change the wording to "designed to help you meet…" until you do.

## 4. How to promote it

### Developer adoption (months 0–3)
- **The GitHub README is your real landing page.** Include a 60-second `docker compose up` quickstart, a GIF of a scan blocking a vulnerable image, a comparison table and badges.
- Launch on **Hacker News (Show HN)**, **Reddit** (r/devops, r/kubernetes, r/selfhosted, r/netsec) and **Product Hunt**, all in the same week. On HN, lead with the technical story ("We built an AGPL artifact registry with built-in SBOM + CVE gating").
- Get listed in **awesome-selfhosted**, **awesome-devsecops**, **awesome-sbom**, the CNCF Landscape and AlternativeTo (as an alternative to JFrog, Nexus and Harbor).
- Publish a **Helm chart on Artifact Hub** and a one-click template for DigitalOcean, Railway and similar platforms.

### Content and SEO (ongoing)
- Write high-intent comparison pages: "JFrog Artifactory alternative", "Nexus vs SecureStor", "Harbor vs SecureStor", "self-hosted npm registry", "private PyPI server".
- Write regulation pieces, which is where your strongest angle is: **EU Cyber Resilience Act SBOM requirements**, EO 14028, CERT-In. CRA reporting obligations start in 2026, so buyers are searching right now.
- Make a migration guide plus the `securestor-migrate` CLI. Switching cost is what stops JFrog/Nexus users from moving.

### Community
- Open GitHub Discussions and/or Discord, and run a public roadmap.
- Give conference talks and submit CFPs: KubeCon, OpenSSF Day, FOSDEM, DevOpsDays, OWASP chapters.
- Apply for **OpenSSF / CNCF Sandbox** membership. It adds credibility that security buyers trust.

### Sales-led (Enterprise)
- Target **EU manufacturers of connected products**, who are directly affected by the CRA, plus fintech and health companies.
- Turn installs into leads: ask for an *optional* email in the admin UI ("get security advisories"), and run free trials that require a work email.
- Partner with DevSecOps consultancies and MSPs, and offer them a 20% referral share.
- Write case studies with your first three design partners. Offer them a 50% discount in exchange for a logo and a quote.

### Metrics to track
GitHub stars, Docker pulls and Helm installs, then trial signups, trial-to-paid conversion and ARR. Review these every month.
