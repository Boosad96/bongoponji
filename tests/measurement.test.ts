import { afterEach, expect, it } from 'vitest';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const dirs: string[] = [];
afterEach(() => {
  for (const dir of dirs.splice(0)) rmSync(dir, {recursive:true,force:true});
});

// Synthetic parser cases only. No owner exports enter the checkout or test log.
function report(sources: Record<string,string>) {
  const dir = mkdtempSync(join(tmpdir(),'bongoponji-report-'));
  dirs.push(dir);
  const args = Object.entries(sources).flatMap(([source, body]) => {
    const path = join(dir, source + '.csv');
    writeFileSync(path, body);
    return ['--' + source, path];
  });
  return spawnSync('python3',['scripts/measurement-report.py',...args],{encoding:'utf8'});
}

it('keeps sessions, weighted search results, allowed events and period users separate', () => {
  const result = report({
    search: '\uFEFFTop pages,Clicks,Impressions,CTR,Position\nhttps://bongoponji.com/calendar/,1,10,10%,5\n/calendar/?secret,1,30,3.33%,9\n/,0,0,,\n',
    landings: '# GA4\nLanding page + query string,Sessions\n/calendar/?secret,3\n/calendar/,4\n/unknown-private/,5\nhttps://external.example/,6\n',
    events: 'Event name,Event count\nconverter_success,"1,234"\nprivate,3\n',
    returning: 'Returning users\n10\n',
  });
  expect(result.status).toBe(0);
  expect(JSON.parse(result.stdout)).toEqual({
    search: [
      {path:'/calendar/',clicks:2,impressions:40,ctr_percent:5,position:8},
      {path:'/',clicks:0,impressions:0,ctr_percent:null,position:null},
    ],
    landings: [{path:'/calendar/',sessions:7}],
    events: {converter_success:1234}, returning:10,
  });
});

it('rejects overlapping user totals, malformed counts and unexpected headers without echoing rows', () => {
  const cases: Record<string, string>[] = [
    {returning:'Returning users\n1\n2\n'},
    {events:'Event name,Event count\nwidget_copy,private\n'},
    {search:'Query,Clicks,Impressions\nprivate,1,2\n'},
  ];
  for (const sources of cases) {
    const result = report(sources);
    expect(result.status).not.toBe(0);
    expect(result.stdout).toBe('');
    expect(result.stderr).not.toContain('private');
  }
});
