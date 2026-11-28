# Security Policy

## Scope
This repository contains a static HTML/CSS/JavaScript page and a six-entry public affiliate catalog.

## Reporting
Report suspected vulnerabilities privately to the repository owner through GitHub's security reporting feature where available. Do not publish sensitive exploit details in an issue.

## Security boundaries
- No secrets, tokens, credentials, personal data, or payment information belong in this repository.
- No third-party JavaScript or CSS runtime dependencies are used.
- Product names are rendered with DOM text nodes; imported content is not interpreted as HTML.
- External affiliate links use `target="_blank"` and `rel="sponsored nofollow noopener noreferrer"`.
- The page does not perform automatic redirects or background requests to affiliate destinations.
- Do not add analytics, cookies, trackers, checkout, or account features without a separate reviewed scope.
