---
permalink: /
title: "Wenxuan Bao"
seo_title: "Wenxuan Bao | AI Security & Privacy Researcher at Visa Research"
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

About Me
------
I’m Wenxuan Bao (包文轩), a Staff Research Scientist at [Visa Research]({{ site.author.visa_profile }}). On the GenAI Trust & Efficiency (GATE) team, I study how to verify that AI agents follow a user’s instructions even when a webpage or document gives them conflicting directions.

I also study what language models can reveal about private data. My collaborators and I developed [PD-RAG](/pdrag/) to protect documents in retrieval-augmented generation and [PD-SGD](/pdsgd/) to protect individual training examples.

I earned my Ph.D. in Computer Science at the [University of Florida](https://www.ufl.edu/) in December 2025. [Vincent Bindschaedler](https://vbinds.ch/) advised me at the [Florida Institute for Cybersecurity Research (FICS)](https://fics.institute.ufl.edu/).

<nav class="profile-links" aria-label="Contact and research">
  <a href="mailto:{{ site.author.email }}">{{ site.author.email }}</a>
  <a href="/cv/">CV</a>
  <a href="/publications/">Publications</a>
  <a href="{{ site.author.googlescholar }}">Google Scholar</a>
</nav>

Research Interests
------
- **AI agent security and reliability.** I’m interested in how to detect when an agent takes an action the user never requested.
- **Privacy-preserving machine learning.** I work on [data augmentation under differential privacy](/publications/#dpmix) and study [which results hold up across experiments](/publications/#dpml).
- **Machine learning security.** I investigate what attackers can infer from model outputs, including [anonymized speech](/publications/#xvector).

News
------
- **Sep 2026** · [PD-RAG](/pdrag/) was accepted at NeurIPS 2026.
- **Feb 2026** · I joined Visa Research as a Staff Research Scientist.
- **Oct 2025** · I was named a NeurIPS 2025 Top Reviewer.
- **Sep 2025** · [PD-SGD](/pdsgd/) was accepted at NeurIPS 2025, and our [work on deniable storage](/publications/#mute) was accepted at ACSAC 2025.

<h2 id="media-coverage">Media Coverage</h2>

- **Oct 2026** · **FICS Research** · [Privacy-preserving AI framework accepted to NeurIPS 2026](https://fics.institute.ufl.edu/oct-2026-newsletter/) · [PD-RAG](/pdrag/)
- **Dec 2025** · **University of Florida News** · [UF researchers develop new training method to help AI tools learn safely](https://news.ufl.edu/2025/12/new-training-method-to-help-ai/) · [PD-SGD](/pdsgd/)

<h2 id="publications">Publications</h2>

{% include publication-list.html %}
