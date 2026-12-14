// Öffnet die veröffentlichte Sa-Pa-Karte mit echten Daten und zeichnet auf, was passiert.
const { webkit, devices } = require('playwright');
const ORT = process.argv[2] || 'sapa', GIPFEL = new RegExp(process.argv[3] || 'Phan Xi');
const URL_ = `https://kidkodama.github.io/schutzgebiete-vietnam/${ORT}/?t=` + Date.now();
(async () => {
  for (const [nm, opt] of [[ORT + '-ipad', devices['iPad Pro 11 landscape']], [ORT + '-iphone', devices['iPhone 14']]]) {
    console.log('=== ' + nm);
    const b = await webkit.launch(); const c = await b.newContext({ ...opt, acceptDownloads: true }); const p = await c.newPage();
    const fehl = {};
    p.on('pageerror', e => console.log('SEITENFEHLER', e.message));
    p.on('response', r => { if (r.status() >= 400) { const h = new URL(r.url()).host + ' ' + r.status(); fehl[h] = (fehl[h] || 0) + 1; } });
    p.on('requestfailed', q => { const h = new URL(q.url()).host + ' FEHL'; fehl[h] = (fehl[h] || 0) + 1; });
    await p.goto(URL_, { timeout: 60000 });
    try { await p.waitForFunction(() => /Wegst/.test(document.querySelector('#a-wandern .vsub')?.textContent || '') && /an \d/.test(document.getElementById('st-schlangen').textContent), { timeout: 90000 }); } catch (e) { console.log('Frist abgelaufen'); }
    await p.waitForTimeout(6000);
    for (const i of ['st-natur', 'st-voegel', 'st-schlangen', 'st-wdpa', 'st-stadt', 'st-orte']) console.log(i, (await p.textContent('#' + i)).slice(0, 150));
    console.log('Zähler', JSON.stringify(await p.evaluate(() => zaehler)));
    await p.screenshot({ path: `test-bilder/${nm}-1-karte.png` });
    await p.evaluate((muster) => { const R = new RegExp(muster); const r = records.find(x => R.test(x.name)); if (r) { map.setView(r.layer.getLatLng ? r.layer.getLatLng() : r.layer.getBounds().getCenter(), 13, { animate: false }); r.layer.openPopup ? r.layer.openPopup() : null; } }, GIPFEL.source);
    await p.waitForTimeout(3500);
    console.log('Gipfel', (await p.locator('.leaflet-popup-content').textContent().catch(() => 'KEIN POPUP')).replace(/\s+/g, ' ').slice(0, 300));
    await p.screenshot({ path: `test-bilder/${nm}-2-fansipan.png` });
    await p.evaluate(() => { map.closePopup(); });
    await p.locator('#ansichten .tab[data-a=wandern]').click(); await p.waitForTimeout(500);
    console.log('Wandern', await p.textContent('#a-wandern .vsub'));
    await p.screenshot({ path: `test-bilder/${nm}-3-wandern.png` });
    await p.locator('#a-wandern .va').first().click(); await p.waitForTimeout(4000);
    console.log('Banner', await p.locator('.vbanner').textContent().catch(() => 'KEIN BANNER'));
    await p.screenshot({ path: `test-bilder/${nm}-4-route.png` });
    if (await p.locator('#ansichten .tab[data-a=gift]').count()) {
      await p.locator('#ansichten .tab[data-a=gift]').click(); await p.waitForSelector('#a-gift details', { timeout: 30000 });
      console.log('Gift', await p.textContent('#a-gift .vsub'));
      await p.locator('#a-gift details:has(.va) summary').first().click(); await p.locator('#a-gift details[open] .va').first().click();
      await p.waitForSelector('#a-gift .vk', { timeout: 30000 }); await p.waitForTimeout(2500);
      console.log(' Art', (await p.textContent('#a-gift .vd')).replace(/\s+/g, ' ').slice(0, 200));
      await p.screenshot({ path: `test-bilder/${nm}-5-gift.png` });
      await p.locator('#ansichten .tab[data-a=pflanzen]').click(); await p.waitForSelector('#a-pflanzen .chip', { timeout: 30000 });
      console.log('Pflanzen', await p.textContent('#a-pflanzen .vsub'));
      await p.locator('#a-pflanzen .chip[data-g=rhodo]').click(); await p.locator('#a-pflanzen .pgrid').scrollIntoViewIfNeeded(); await p.waitForTimeout(8000);
      console.log(' Bilder', JSON.stringify(await p.$$eval('#a-pflanzen img.bild', x => ({ n: x.length, mit: x.filter(i => i.getAttribute('src') && i.naturalWidth > 0).length }))));
      await p.screenshot({ path: `test-bilder/${nm}-6-pflanzen.png` });
      if (await p.locator('#ansichten .tab[data-a=meer]').count()) {
        await p.locator('#ansichten .tab[data-a=meer]').click(); await p.waitForFunction(() => /Arten aus Meer|nicht geladen/.test(document.querySelector('#a-meer .vsub').textContent), { timeout: 30000 });
        console.log('Meer', await p.textContent('#a-meer .vsub'));
        console.log(' Gruppen', JSON.stringify(await p.$$eval('#a-meer .vliste:not(.mgefahr) summary', x => x.map(y => y.textContent.replace(/\s+/g, ' ').trim()))));
        await p.locator('#a-meer .vliste:not(.mgefahr) details[open] .va').first().click(); await p.waitForSelector('#a-meer .vk', { timeout: 30000 }); await p.waitForTimeout(2500);
        console.log(' Art', (await p.textContent('#a-meer .vd')).replace(/\s+/g, ' ').slice(0, 200));
        await p.locator('#a-meer .vk').click(); await p.waitForTimeout(5000);
        console.log(' Banner', (await p.textContent('.vbanner')).replace(/\s+/g, ' ').slice(0, 160));
        await p.screenshot({ path: `test-bilder/${nm}-7-meer.png` });
      }
    }
    console.log('Fehlgeschlagene Abrufe', JSON.stringify(fehl));
    await b.close();
  }
})().catch(e => { console.log('ABBRUCH', e.message); process.exit(0); });
