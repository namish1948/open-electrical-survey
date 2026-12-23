from pathlib import Path
from playwright.sync_api import sync_playwright
import csv
with sync_playwright() as pw:
    b=pw.chromium.launch()
    p=b.new_page(viewport={'width':375,'height':810})
    p.goto(Path('index.html').resolve().as_uri())
    p.click('#demo')
    p.reload()
    assert '15 MCBs' in p.inner_text('#stats')
    assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
    with p.expect_download() as d:
        p.click('#download')
    with open(d.value.path(),encoding='utf-8-sig') as f:
        assert ['Building','','','MCBs','15'] in list(csv.reader(f))
    p.select_option('#filter','1')
    assert 'MCBs × 9' in p.inner_text('#summary')
    p.locator('article button').first.click()
    p.fill('#q0','0')
    p.click('.go')
    assert not p.evaluate('document.querySelector("#survey").checkValidity()')
    p.fill('#q0','3')
    p.click('.go')
    assert '14 MCBs' in p.inner_text('#stats')
    b.close()
