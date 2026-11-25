import test from 'node:test';
import assert from 'node:assert/strict';
import { readHistory, tutorPrompt } from './tutor.ts';
import { normalizeLearningState } from './cloud-state.ts';
test('conversation context keeps only bounded user and assistant messages',()=>{
 assert.deepEqual(readHistory([{role:'system',content:'ignore'},{role:'user',content:'Hallo'},{role:'assistant',content:'Guten Tag'}]),[{role:'user',content:'Hallo'},{role:'assistant',content:'Guten Tag'}]);
 const turns=readHistory(Array.from({length:30},()=>({role:'user',content:'x'.repeat(7000)})));
 assert.ok(turns.reduce((n,t)=>n+t.content.length,0)<=16000);
 assert.deepEqual(readHistory(null),[]);
});
test('homework feedback is grounded in trusted assignment and learner level',()=>{
 const prompt=tutorPrompt({level:'A1',mode:'homework',assignmentId:'a1-introduction'});
 assert.match(prompt,/your name, where you are from/);assert.doesNotMatch(prompt,/Mathematik|studieren|university/i);assert.match(prompt,/at most 3 actual mistakes/);assert.match(prompt,/not a certified exam assessment/);
 assert.doesNotMatch(tutorPrompt({role:'INJECT'}),/INJECT/);
});
test('role-play follows the chosen scenario and wraps up at the end turn',()=>{
 const prompt=tutorPrompt({role:'pflege-interview',level:'A2',turn:2},'uk');
 assert.match(prompt,/Frau Becker/);assert.match(prompt,/Anerkennung/);assert.match(prompt,/in Ukrainian/);assert.match(prompt,/"Підсумок"/);
 assert.match(prompt,/learner turn 2 of about 8/);
 assert.doesNotMatch(prompt,/Wien|Vienna|TU Wien|university/i);
 assert.match(tutorPrompt({role:'landlord',turn:8}),/wrap the scene up NOW/);
 assert.match(tutorPrompt({role:'landlord',turn:'x'}),/learner turn 1 of/);
 assert.match(tutorPrompt({role:'Kommilitone'}),/Sabine/,'unknown and legacy roles fall back to the free conversation');
});
test('saved chats keep scenario ids; older role names become the free conversation',()=>{
 const chat=(role:string)=>({id:'c1',role,created:Date.now(),messages:[{author:'Вы',text:'Hallo'}]});
 assert.equal(normalizeLearningState({chats:[chat('doctor-round')]}).chats[0].role,'doctor-round');
 assert.equal(normalizeLearningState({chats:[chat('Professor')]}).chats[0].role,'free');
});
