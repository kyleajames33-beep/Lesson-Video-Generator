// Make an existing (unlisted or private) upload public. Never deletes, never re-uploads.
// Usage: YT_PUBLISH_OK=1 node scripts/youtube-set-public.mjs --id VIDEO_ID [--record out/youtube/<lesson>-<rev>.json] [--dry-run]
// Owner ruling, 4 Dec 2026: release straight from passed checks. Refuses without YT_PUBLISH_OK=1. Never prints or logs a token.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const args = Object.fromEntries(process.argv.slice(2).reduce((acc, a, i, all) => {
	if (a.startsWith('--')) acc.push([a.slice(2), all[i + 1] && !all[i + 1].startsWith('--') ? all[i + 1] : true]);
	return acc;
}, []));
const id = args.id;
if (!id || id === true) { console.error('Missing --id'); process.exit(1); }
if (!args['dry-run'] && process.env.YT_PUBLISH_OK !== '1') { console.error('Refusing to publish: set YT_PUBLISH_OK=1.'); process.exit(1); }

const rawClient = JSON.parse(fs.readFileSync(path.join(ROOT, 'secrets/youtube-client.json'), 'utf8'));
const client = rawClient.installed ?? rawClient.web;
const {refresh_token} = JSON.parse(fs.readFileSync(path.join(ROOT, 'secrets/youtube-token.json'), 'utf8'));
const tr = await fetch(client.token_uri ?? 'https://oauth2.googleapis.com/token', {method: 'POST',
	headers: {'Content-Type': 'application/x-www-form-urlencoded'},
	body: new URLSearchParams({client_id: client.client_id, client_secret: client.client_secret ?? '', refresh_token, grant_type: 'refresh_token'})});
const tj = await tr.json();
if (!tr.ok) { console.error(`Could not refresh the access token (${tr.status}): ${tj.error}.`); process.exit(1); }
const auth = {Authorization: `Bearer ${tj.access_token}`};

const v = await (await fetch(`https://www.googleapis.com/youtube/v3/videos?part=snippet,status&id=${id}`, {headers: auth})).json();
const item = v.items?.[0];
if (!item) { console.error(`No video ${id} on this channel.`); process.exit(1); }
const s = item.status;
console.log(`Video ${id}: "${item.snippet.title}" (${s.privacyStatus}, upload ${s.uploadStatus})`);
if (s.uploadStatus !== 'processed') { console.error('Not processed yet: leave it and retry later.'); process.exit(1); }
if (s.privacyStatus === 'public') { console.log('Already public.'); }
else if (args['dry-run']) { console.log('Dry run: nothing changed.'); process.exit(0); }
else {
	const u = await fetch('https://www.googleapis.com/youtube/v3/videos?part=status', {method: 'PUT', headers: {...auth, 'Content-Type': 'application/json'},
		body: JSON.stringify({id, status: {privacyStatus: 'public', selfDeclaredMadeForKids: s.selfDeclaredMadeForKids ?? false,
			embeddable: s.embeddable ?? true, license: s.license ?? 'youtube', publicStatsViewable: s.publicStatsViewable ?? true}})});
	const uj = await u.json();
	if (!u.ok) { console.error(`Set public failed (${u.status}): ${uj.error?.errors?.[0]?.reason ?? uj.error?.message}`); process.exit(1); }
	console.log(`Set public: ${u.status}`);
}
if (args.record && args.record !== true) {
	const rec = path.resolve(ROOT, String(args.record));
	const r = JSON.parse(fs.readFileSync(rec, 'utf8'));
	r.privacy = 'public';
	r.madePublicAt = new Date().toISOString();
	fs.writeFileSync(rec, JSON.stringify(r, null, 2) + '\n');
}
