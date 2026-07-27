# Capstone Sample App

This is a minimal demo web app that demonstrates the ideas from the provided image: a final project that is responsive, optimized for performance, and cross-browser friendly.

How to run locally:

```bash
# from this folder
python -m http.server 8000
```

Then open http://localhost:8000 in your browser.

Notes on optimizations included:
- Images use `loading="lazy"` and an `IntersectionObserver` fallback.
- Critical CSS included inline; main styles in `styles.css` and preloaded.
- Minimal JS deferred with `defer` to avoid blocking rendering.
