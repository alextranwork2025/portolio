import {test} from "node:test";
import assert from "node:assert/strict";
import {createState, reduce, validate, gate} from "../lib/demo/payroll.ts";
const act=(s,type)=>reduce(s,{type});
const correct=(s,rule)=>reduce(s,{type:"correct",issue:validate(s.rows).find(i=>i.rule===rule)});
test("mixed input identifies duplicate, mismatch, warning",()=>{
 const s=createState(); assert.deepEqual(validate(s.rows).map(i=>i.rule),["BR-01","BR-02","LAB-W01"]);assert.equal(gate(s),"blocked-validation");
});
test("unvalidated, erroneous, and unapproved data cannot lock",()=>{
 let s=createState();s=act(s,"lock");assert.equal(s.log.at(-1),"blocked-validation");s=act(s,"validate");s=act(s,"lock");assert.equal(s.log.at(-1),"blocked-errors");assert.equal(s.locked,false);
 let clean=act(createState("clean"),"validate");clean=act(clean,"lock");assert.equal(clean.log.at(-1),"blocked-approval");
});
test("correcting input invalidates prior checks and only removes the duplicated record",()=>{
 let s=act(createState(),"validate");s=correct(s,"BR-01");assert.equal(s.rows.length,3);assert.equal(s.rows[0].id,"01");assert.equal(s.validated,false);assert.equal(s.approved,false);s=act(s,"validate");s=correct(s,"BR-02");assert.equal(s.validated,false);assert.deepEqual(validate(s.rows).map(i=>i.rule),["LAB-W01"]);
});
test("warning requires acknowledgement before approve",()=>{
 let s=act(createState("warning"),"validate");s=act(s,"approve");assert.equal(s.log.at(-1),"blocked-warnings");assert.equal(s.approved,false);s=act(s,"acknowledge");s=act(s,"approve");assert.equal(s.approved,true);s=act(s,"lock");assert.equal(s.locked,true);
});
test("locked record rejects validation, edit, and mutation; reset starts clean session",()=>{
 let s=act(act(act(createState("clean"),"validate"),"approve"),"lock");const rows=structuredClone(s.rows);s=act(s,"attempt-edit");assert.equal(s.log.at(-1),"blocked-locked");assert.deepEqual(s.rows,rows);s=act(s,"validate");assert.equal(s.locked,true);assert.equal(s.approved,true);
 s=reduce(s,{type:"load",scenario:"mixed"});assert.equal(s.locked,false);assert.deepEqual(s.log,["loaded"]);assert.equal(s.rows.length,4);
});
test("revalidation invalidates prior approval and acknowledgement",()=>{
 let s=act(act(act(createState("warning"),"validate"),"acknowledge"),"approve");assert.equal(s.approved,true);s=act(s,"validate");assert.equal(s.approved,false);assert.equal(s.acknowledged,false);assert.equal(gate(s),"blocked-warnings");
});
test("complete mixed workflow and reject post-lock mutation",()=>{
 let s=createState();for(const rule of ["BR-01","BR-02"]){s=act(s,"validate");s=correct(s,rule);}
 s=act(s,"validate");s=act(s,"acknowledge");s=act(s,"approve");s=act(s,"lock");assert.equal(s.locked,true);assert.equal(s.rows.length,3);const snapshot=structuredClone(s.rows);s=reduce(s,{type:"correct",issue:{row:"01",rule:"BR-01",severity:"error"}});assert.deepEqual(s.rows,snapshot);assert.equal(s.log.at(-1),"blocked-locked");
});
