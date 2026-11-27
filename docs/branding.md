# Favicon and branding asset status

## Status: logo asset pending

The default Next.js favicon has been removed. No approved Localezo logo asset exists in this
repository yet, so this project intentionally does not invent or ship a replacement mark.

## Pending asset contract

When the approved Localezo brand asset is supplied, add it to `public/branding/` using these names:

```text
public/branding/localezo-mark.svg
public/branding/localezo-icon-192.png
public/branding/localezo-icon-512.png
public/branding/localezo-apple-touch-icon.png
```

Then add the corresponding App Router file conventions:

```text
src/app/icon.svg
src/app/icon192.png
src/app/icon512.png
src/app/apple-icon.png
```

Do not use a generated letter mark or placeholder logo in production. The favicon should match the
approved Localezo identity, not a new design created for this blog.
