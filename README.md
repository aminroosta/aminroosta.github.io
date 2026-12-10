# [Amin's Blog](https://aminroosta.github.io/)

* Requirements
  * https://jekyllrb.com/docs/installation/
```sh
# ruby -v
# gem -v
# gcc -v
# make -v
gem install jekyll
bundle install
```

* Local dev
```sh
bundle exec jekyll serve
```

To make a standalone image open in the image viewer, add the `expandable` class:

```markdown
![Diagram showing the flow of funds](/assets/images/diagram.webp){: .expandable}
```

In HTML, use `<img class="expandable" src="..." alt="...">`. Leave the image unlinked; the viewer adds the button.

Set `lecture_nav: true` in a post’s front matter to build a scroll-tracking index from its `## Lecture N: …` and `### Part N: …` headings.
