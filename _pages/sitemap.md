---
title: "Sitemap"
permalink: /sitemap/
sitemap: false
description: "Research, publications, media coverage, and projects by Wenxuan Bao."
---

- [Wenxuan Bao](/)
- [Curriculum Vitae](/cv/)
- [Media Coverage](/#media-coverage)
- [Publications](/publications/)

## Research Projects

{% for paper in site.data.papers %}{% if paper.links.Project %}- [{{ paper.title }}]({{ paper.links.Project }})
{% endif %}{% endfor %}

[XML sitemap](/sitemap.xml)
