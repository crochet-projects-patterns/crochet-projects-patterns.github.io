const main = document.querySelector("main");
const siteTitle = "The Crochet Nest | Easy Crochet Patterns";
const pages = {
  about: ["About The Crochet Nest", "<p>The Crochet Nest is a collection of easy crochet patterns for things you can use every day. Start with a circle, a strip or a square, and turn it into something that fits your home.</p><p>Each pattern uses US crochet terms and includes stitch counts, sizing checkpoints and finishing notes. The project illustrations show the intended shapes and textures. Use the written counts as you work.</p>"],
  privacy: ["Privacy Policy", "<p>The Crochet Nest serves its patterns, images and scripts as local site files. The page code uses no advertising cookies, analytics tags or contact form. Your browser requests these files from the website host, which may log request information such as an IP address and the time of a visit.</p><p>If you email the blog, your email provider handles the message and the recipient receives the address and details you include. You can use the <a href='#contact'>contact page</a> for privacy questions.</p>"],
  terms: ["Terms of Service", "<p>You are welcome to follow the patterns and adapt the measurements for your own projects. Please link readers to the original pattern when sharing the site. For permission to republish the articles or images, <a href='#contact'>contact The Crochet Nest</a>.</p><p>Use the site lawfully and respectfully. Finished dimensions and yarn requirements depend on the materials and tension you choose. Check the fit and follow the care instructions on your yarn label.</p>"],
  contact: ["Contact The Crochet Nest", "<p>Have a pattern question or spotted a stitch count that needs a closer look? Include the pattern title and the row or round you are working on so we can follow along.</p><p><a href='mailto:contact@carolynadamsulo-creator.github.io'>contact@carolynadamsulo-creator.github.io</a></p>"]
};
function library(standalone) {
  const heading = standalone ? "h1" : "h2";
  return `<section class="library"><div class="sectionhead"><${heading}>The pattern library</${heading}><span class="meta">4 patterns</span></div><div class="grid">${posts.map(post => `
    <article class="card"><a href="#${post.id}"><img loading="lazy" src="${post.image}" alt="${post.alt}"><div class="meta">${post.category}</div><h3>${post.title}</h3></a>
    <p>${post.excerpt.split("\n")[0]}</p><a class="link" href="#${post.id}" aria-label="Read ${post.title}">Read pattern ↗</a></article>`).join("")}</div></section>`;
}
function render() {
  const route = location.hash.slice(1) || "home";
  if (route === "main") { main.focus(); return; }
  const post = posts.find(item => item.id === route);
  const page = Object.hasOwn(pages, route) ? pages[route] : null;
  document.title = post ? post.title + " | The Crochet Nest" : page ? page[0] + " | The Crochet Nest" : siteTitle;
  if (route === "home" || route === "patterns") {
    const hero = `<section class="hero"><div class="intro"><div class="eyebrow">The Crochet Nest</div><h1>Easy crochet<br><i>patterns.</i></h1><p>Make something for your morning coffee, your walk to work or the little things you carry.</p><a class="btn" href="#patterns">Browse patterns <span aria-hidden="true">↘</span></a></div><img src="./assets/workbasket.png" alt="A wicker workbasket of terracotta, oat and sage yarn beside a crochet hook"></section>`;
    main.innerHTML = '<div class="wrap">' + (route === "home" ? hero : "") + library(route === "patterns") + '</div>';
  } else if (post) {
    main.innerHTML = `<article class="reader"><a class="link" href="#patterns">← Pattern library</a><p class="meta">${post.category} · ${post.technique}</p><h1>${post.title}</h1><time>${post.date}</time><img class="cover" src="${post.image}" alt="${post.alt}"><details><summary>Pattern preview</summary><p class="description">${post.excerpt}</p></details><div class="prose">${post.content}</div><a class="link" href="#patterns">← All patterns</a></article>`;
  } else {
    main.innerHTML = `<section class="reader info"><a class="link" href="#home">← Home</a><h1>${page ? page[0] : "Page not found"}</h1><div class="prose">${page ? page[1] : '<p>Find your next project in the <a href="#patterns">pattern library</a>.</p>'}</div></section>`;
  }
  window.scrollTo(0, 0);
}
document.querySelector(".skip").addEventListener("click", event => { event.preventDefault(); main.focus(); });
window.addEventListener("hashchange", () => { render(); main.focus({preventScroll:true}); });
render();
