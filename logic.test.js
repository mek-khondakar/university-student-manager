import {test} from 'node:test';import assert from 'node:assert/strict';import {summarize, validAttendance} from './logic.js';
test('weighted attendance and assignment summary',()=>{assert.deepEqual(summarize([{done:true},{done:false}],[{attended:9,total:10},{attended:1,total:2}],[{date:'2026-12-30'},{date:'2026-12-20'}],'2026-12-25'),{pending:1,completion:50,attendance:83,exams:1});});
test('attendance must be realistic',()=>{assert(validAttendance(8,10));assert(!validAttendance(11,10));assert(!validAttendance(0,0));assert(!validAttendance(2.5,3));});
