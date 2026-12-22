import test from "node:test";
import assert from "node:assert/strict";
import { websiteSchema, profilePageSchema, articleSchema, serializeJsonLd } from "../lib/structured-data.ts";

const base = "https://alextran.vercel.app";
test("website and bilingual profiles use one stable public identity", () => {
  for (const locale of ["vi", "en"]) {
    const site = websiteSchema(base, locale);
    const profile = profilePageSchema(base, locale);
    assert.equal(site["@graph"][0].publisher["@id"], profile.mainEntity["@id"]);
    assert.equal(profile.mainEntity.url, base + "/" + locale + "/about");
    assert.deepEqual(site["@graph"][0].inLanguage, ["vi", "en"]);
    assert.equal(profile.mainEntity.name, "Trần Việt Anh");
    assert.doesNotMatch(JSON.stringify(profile), /email|telephone|birthDate|cv-tran-viet-anh\.pdf/);
  }
});
test("article metadata uses real author, title and date only", () => {
  const article = articleSchema(base, "vi", {slug:"sample",title:"BA",description:"Example",publishedOn:"2026-12-19"});
  assert.equal(article.datePublished, "2026-12-19");
  assert.equal(article.author["@id"], base+"/#person");
  assert.equal(article.url, base+"/vi/articles/sample");
  assert.equal(article.dateModified, undefined);
});
test("JSON-LD is safely serialized", () => {
  const input = { text: "</script><script>alert(1)</script>" };
  assert.doesNotMatch(serializeJsonLd(input), /</);
  assert.deepEqual(JSON.parse(serializeJsonLd(input)), input);
});
