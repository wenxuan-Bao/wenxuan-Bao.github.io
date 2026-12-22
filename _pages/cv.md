---
title: "Curriculum Vitae"
permalink: /cv/
seo_title: "Wenxuan Bao | Curriculum Vitae | Visa Research"
description: "Wenxuan Bao, Staff Research Scientist at Visa Research. Research on AI agent security and private machine learning, publications, education and a two-page CV."
author_profile: true
redirect_from:
  - /resume
---

**Wenxuan Bao (包文轩)** · Austin, TX · [{{ site.author.email }}](mailto:{{ site.author.email }})

[Staff Research Scientist @ Visa Research]({{ site.author.visa_profile }})<br>
I study how AI agents handle conflicting instructions and what language models can reveal about private data.

<nav class="profile-links" aria-label="CV and publications">
  <a href="/files/Wenxuan_Bao_CV.pdf"><strong>Download CV (PDF, 2 pages)</strong></a>
  <a href="/publications/">Publications</a>
  <a href="{{ site.author.googlescholar }}">Google Scholar</a>
</nav>

## Research Experience

**Staff Research Scientist** · Visa Research · Feb 2026 to present

On the GenAI Trust & Efficiency (GATE) team, I develop methods to check whether AI agents follow the user’s instructions when they encounter untrusted content. I co-developed [PD-RAG](/pdrag/), which tests whether several disjoint groups of documents could have produced the same answer.

**Research Assistant** · University of Florida · Aug 2020 to Dec 2025

I studied how to protect individual training examples while preserving model accuracy. My work included [PD-SGD](/pdsgd/), [DP-Mix](/publications/#dpmix) and a [reproducibility study of 11 private learning methods](/publications/#dpml).

**Research Intern** · Visa Research · May to Aug 2024

I used membership inference attacks to test whether an attacker could identify a model’s training examples. I developed defenses based on plausible deniability and differential privacy.

**Research Intern** · NEC Laboratories America · May to Jul 2022

I led a project combining differential privacy and secure multiparty computation in federated learning. I also helped design a benchmark for private federated learning.

## Selected Publications

{% assign dpmix = site.data.papers | where: "id", "dpmix" | first %}
{% assign dpml = site.data.papers | where: "id", "dpml" | first %}
{% assign pdsgd = site.data.papers | where: "id", "pdsgd" | first %}
{% assign pdrag = site.data.papers | where: "id", "pdrag" | first %}

- **[PD-RAG](/pdrag/)** · NeurIPS 2026<br>
  Protecting private documents during retrieval-augmented generation. [Paper]({{ pdrag.links.PDF }}) · [Slides]({{ pdrag.links.Slides }})
- **[PD-SGD](/pdsgd/)** · NeurIPS 2025<br>
  Using a privacy test to decide which model updates to accept. [Paper]({{ pdsgd.links.PDF }}) · [Slides]({{ pdsgd.links.Slides }})
- **[R+R](/publications/#dpml)** · ACSAC 2024<br>
  Testing whether published results in private machine learning hold up under different experimental conditions. [Code]({{ dpml.links.Code }})
- **[DP-Mix](/publications/#dpmix)** · NeurIPS 2023<br>
  Adapting mixup data augmentation to differentially private learning. [Code]({{ dpmix.links.Code }})

[Full publication list and citation details](/publications/)

## Education

- **Ph.D. in Computer Science** · University of Florida · Dec 2025<br>
  Advised by [Vincent Bindschaedler](https://vbinds.ch/) at the [Florida Institute for Cybersecurity Research](https://fics.institute.ufl.edu/).
- **M.S. in Electrical and Computer Engineering** · University of Florida · May 2021
- **B.Eng. in Electrical Engineering** · Chongqing University of Technology · Jun 2019

## Teaching, Mentoring and Service

- Teaching assistant for Machine Learning Engineering (CAI 4104), 2025.
- Guest lecturer on AI and language model security in Computer and Network Security (CNT 5410), 2024.
- Mentored undergraduate and junior Ph.D. students on experimental design for research on stalkerware and AI privacy.
- Reviewed papers for NeurIPS, ICLR, ICML and AISTATS.

## Honors and Awards

- NeurIPS Top Reviewer, 2025
- University of Florida CISE Graduate Fellowship, 2023
- Third Prize, China National Mathematics Competition for College Students, 2016
