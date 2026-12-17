# Blog content

One folder per page. The folder path below this directory is the URL below
`/resources/blog/`, and it may nest (pillar/hub/page):

```
src/content/blog/<path>/index.md      body (markdown; its first H1 is the title and isn't rendered twice)
src/content/blog/<path>/meta.json     title, meta_description, canonical_url, author, publish_date,
                                      modified_date, hero_image, hero_image_alt, breadcrumbs
src/content/blog/<path>/schema.json   JSON-LD @graph, emitted as-is
public/assets/blog/<path>/header.png  hero image (meta.json hero_image points at it)
```

The blog engine (seogeoaioworker-cvat, `publish.target: github`) writes these
through a pull request. Hand edits follow the same layout. Rendering lives in
`src/lib/blog.ts` and `src/app/resources/blog/`.
