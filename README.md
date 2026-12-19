# Forteviq — BAS marketing site

A one-page concept marketing site based on the user's licensed Sandbox Demo 32 (Bootstrap 5) and Forteviq Midnight & Azure visual system. No Sass, Node.js, backend, or build pipeline is required to serve the site.

## Preview locally

Unzip the package, change to its directory, then run:

    python3 -m http.server 8080

Open http://localhost:8080.

## Deploy

The package contains the complete static web root: index.html and assets/. Copy those into the document root of the marketing host (e.g. /var/www/forteviq). For the existing mock-forteviq repository, copy index.html and assets/forteviq/ into dist/. The remaining bundled assets already exist in the supplied repository. Leave dist/demo32.html untouched. Existing dist/index.html is the default Sandbox home page and will be replaced; use a Git branch or backup first. Remove unused demo pages from the public document root by publishing only this package.

The licensed Sandbox CSS/JS and assets are included only for this owner's website. Retain the original template license and do not distribute the template as a competing template product. Inter and Manrope font licenses are included alongside the fonts.

## Admin service

Admin launch/login links use https://admin.forteviq.com, the provisional address supplied for this project. Change adminUrl in assets/forteviq/config.js when the live URL is finalized. Also update the HTML href fallbacks if changing the URL, so links work without JavaScript. The marketing site does not collect credentials, create accounts, or implement authentication; all account management belongs to the separately deployed Admin service. Verify the DNS, TLS, login and registration paths before sharing the site externally.

## Content and design

The page is an intentional pitch/concept (not a claim of already-deployed BAS features). The interactive portfolio dashboard uses fictional values, and the AI assistant response is an illustration. The proposed architecture includes on-site autonomous Supervisors, outbound sync, HVAC-R monitoring, approved HVAC schedule/setpoint management, alarms, desired state, trends and commissioning. BACnet/SC is planned; MS/TP and Modbus initially use customer-provided routes/gateways. No production compliance, savings, customer or uptime claims are made.

Custom assets live in assets/forteviq/: CSS overrides, plain JavaScript, configuration, branded logo and generated architectural photos. Upstream Sandbox assets are unchanged. Colors are Midnight #14243D, Azure #2563EB, Sky #38BDF8, Slate #64748B and Ice #F1F5F9, with Manrope and Inter typography.

## Verification

The packaged files were checked for local asset references, HTML anchor targets, JavaScript syntax and ZIP integrity. Full browser-rendered visual and responsive testing should be completed on the deployment host. Admin endpoints were not authenticated or tested.
