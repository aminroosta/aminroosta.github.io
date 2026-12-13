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

Set `hidden: true` to unlist a post on the homepage. To show or hide unlisted
posts, tap the blog title five times quickly or press **Alt+Shift+D**
(**Option+Shift+D** on Mac). Unlisted posts are still public at their URLs.
Set `draft: true` to omit a post from the feed and `sitemap: false` to omit it from
a generated sitemap.

To make a standalone image open in the image viewer, add the `expandable` class:

```markdown
![Diagram showing the flow of funds](/assets/images/diagram.webp){: .expandable}
```

In HTML, use `<img class="expandable" src="..." alt="...">`. Leave the image unlinked; the viewer adds the button.

Set `lecture_nav: true` in a post’s front matter to build a scroll-tracking index from its `## Lecture N: …` and `### Part N: …` headings.
