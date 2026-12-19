import {test} from "node:test";
import assert from "node:assert/strict";
import {artifactSlugs,getArtifact,listArtifacts,artifactMarkdown,sampleNotice} from "../lib/artifact/catalog.ts";
import {filterArtifacts} from "../lib/artifact/filter.ts";
test("10 unique artifacts and identical bilingual catalog coverage",()=>{
 assert.equal(artifactSlugs.length,10);assert.equal(new Set(artifactSlugs).size,10);
 assert.deepEqual(listArtifacts("vi").map(x=>x.slug),listArtifacts("en").map(x=>x.slug));
 for(const slug of artifactSlugs){
  const vi=getArtifact("vi",slug),en=getArtifact("en",slug);
  assert.equal(vi.sections.length,en.sections.length);assert.ok(vi.title&&en.title&&vi.description&&en.description);
  for(let j=0;j<vi.sections.length;j++){
   for(const s of [vi.sections[j],en.sections[j]]) {
    assert.ok(s.title);assert.ok(s.paragraphs?.length||s.steps?.length||s.table?.rows.length);
    if(s.table)for(const r of s.table.rows)assert.equal(r.length,s.table.headers.length);
   }
  }
 }
});
test("all related slugs valid and unique, unknown returns no data",()=>{
 for(const slug of artifactSlugs){const a=getArtifact("vi",slug);assert.equal(new Set(a.related).size,a.related.length);assert.ok(a.related.every(r=>r!==slug&&artifactSlugs.includes(r)));}
 assert.equal(getArtifact("vi","unknown"),undefined);assert.equal(artifactMarkdown("en","unknown"),undefined);
});
test("Markdown mirrors localized preview sections and notices",()=>{
 for(const locale of ["vi","en"])for(const slug of artifactSlugs){
  const a=getArtifact(locale,slug),md=artifactMarkdown(locale,slug);assert.ok(md.startsWith("# "));assert.ok(md.includes(a.title));assert.ok(md.includes(sampleNotice(locale)));
  for(const s of a.sections){assert.ok(md.includes("## "+s.title));for(const p of s.paragraphs??[])assert.ok(md.includes(p));for(const p of s.steps??[])assert.ok(md.includes(p));for(const row of s.table?.rows??[])for(const cell of row)assert.ok(md.includes(cell.replace(/\|/g,"\\|")));}
  assert.ok(md.includes("/"+locale+"/case-studies/payroll-validation"));
 }
});
test("RTM IDs correspond to UAT and sample is not claimed accepted",()=>{
 for(const locale of ["vi","en"]){
  const rtm=artifactMarkdown(locale,"rtm"),uat=artifactMarkdown(locale,"uat"),rules=artifactMarkdown(locale,"business-rules");
  for(const [rule,ac] of [["BR-01","AC-01"],["BR-02","AC-02"],["BR-03","AC-03"],["LAB-W01","LAB-AC-01"]]){assert.ok(rtm.includes(rule)&&rtm.includes(ac)&&uat.includes(ac)&&rules.includes(rule));}
  for(let i=1;i<=5;i++)assert.ok(rtm.includes("UAT-0"+i)&&uat.includes("UAT-0"+i));
  assert.ok(uat.includes(locale==="vi"?"Chưa ghi":"Not recorded"));assert.ok(artifactMarkdown(locale,"change-request").includes(locale==="vi"?"chưa duyệt":"Unapproved"));
 }
});
test("accent-insensitive search, category combination, zero and reset",()=>{
 const vi=listArtifacts("vi"),en=listArtifacts("en");
 assert.ok(filterArtifacts(vi,"all","yeu cau").some(x=>x.slug==="brd"));
 assert.deepEqual(filterArtifacts(vi,"modeling","ERD").map(x=>x.slug),["erd"]);
 assert.equal(filterArtifacts(en,"requirements","ERD").length,0);
 assert.equal(filterArtifacts(en,"all","no-such-artifact").length,0);
 assert.equal(filterArtifacts(vi,"all"," ").length,10);
});
