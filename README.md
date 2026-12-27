# Secure SD website

Static site (HTML, CSS, a little JavaScript) for GitHub Pages. No build step.

Files: index.html, styles.css, script.js (all in the repository's top folder). The html5up-directive folder is an older template and is not used by the site.
Add a file named CNAME containing your domain if you use a custom domain.

## Spam protection built in
- The email address is not written anywhere in the page's text. script.js keeps it
  in pieces and only shows it when a visitor clicks "Show email address".
- The form has a hidden honeypot field that people never see and bots fill in.
- Submissions sent within a few seconds of the page loading, or without any typing
  or clicking in the form, are quietly dropped.

## Stronger option: a form service
Set FORM_ENDPOINT in script.js to the endpoint from a static form service
(Formspree or Web3Forms both work with GitHub Pages) and set SHOW_EMAIL to false.
The address then never appears in the page or its code, and the service adds its
own spam filtering and an optional challenge such as a CAPTCHA.
