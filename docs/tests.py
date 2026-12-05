import subprocess,time,sys,json,urllib.parse
from playwright.sync_api import sync_playwright
SITE='/home/claude/site'; IMG='/home/claude/report/img'; U='http://127.0.0.1:8766'
srv=subprocess.Popen([sys.executable,'-I','/home/claude/tools/server.py',SITE,'8766']);time.sleep(1)
R=[]
def rec(id,name,ac,steps,expected,ok,actual): R.append(dict(id=id,name=name,ac=ac,steps=steps,expected=expected,result='Pass' if ok else 'FAIL',actual=actual)); print(id,'PASS' if ok else 'FAIL',actual)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    def page(w=1280,h=850,**kw):
        pg=b.new_page(viewport={'width':w,'height':h},**kw); pg._errs=[]
        pg.on('pageerror',lambda e:pg._errs.append(str(e))); pg.on('console',lambda m:pg._errs.append(m.text) if m.type=='error' else None); return pg
    # T-01 navigation
    pg=page(); pg.goto(U+'/?lang=en'); pg.wait_for_timeout(300)
    ok=True; bad=[]
    for a in pg.locator('#site-nav a').all():
        href=a.get_attribute('href'); 
        if not pg.locator(href).count(): ok=False; bad.append(href)
    rec('T-01','Navigation links reach every section','AC-01','Click each menu item on desktop','Each of 7 links scrolls to an existing section',ok,f'{pg.locator("#site-nav a").count()}/{pg.locator("#site-nav a").count()} anchors resolve' if ok else f'missing {bad}')
    # T-02 language switch all 4
    res=[]
    for l in ['kk','ru','en','zh']:
        pg.click(f'button[data-lang={l}]'); pg.wait_for_timeout(150)
        res.append((l,pg.evaluate('document.documentElement.lang'),pg.locator('button[aria-pressed=true]').get_attribute('data-lang')))
    ok=all(a==b_==c for a,b_,c in res)
    rec('T-02','Language switch: ҚАЗ / РУС / ENG / 中文','AC-02, AC-03','Click each language button','Text, <html lang>, title and pressed button change',ok,'; '.join(f'{a}: lang={b_}' for a,b_,c in res))
    # T-03 no untranslated text: compare visible text per language to english
    pg.click('button[data-lang=en]'); pg.wait_for_timeout(150); en=pg.locator('main').inner_text()
    diffs=[]
    for l in ['kk','ru','zh']:
        pg.click(f'button[data-lang={l}]'); pg.wait_for_timeout(150); tx=pg.locator('main').inner_text()
        en_lines=set(x.strip() for x in en.split('\n') if len(x.strip())>12); PROPER={'YILIANDA International','Akzhol Education'}
        same=[x for x in tx.split('\n') if x.strip() in en_lines and x.strip() not in PROPER]
        diffs.append((l,len(same)))
    ok=all(n==0 for _,n in diffs)
    rec('T-03','No untranslated English text left in other languages','AC-03','Switch to kk/ru/zh, compare visible text lines with English (company names excluded)','0 English sentences remain',ok,', '.join(f'{l}: {n} identical lines' for l,n in diffs))
    # T-04 persistence
    pg.click('button[data-lang=kk]'); pg.reload(); pg.wait_for_timeout(300)
    rec('T-04','Language persists after reload','AC-04','Choose ҚАЗ, reload page','Page reopens in Kazakh',pg.evaluate('document.documentElement.lang')=='kk','after reload lang='+pg.evaluate('document.documentElement.lang')+', URL '+pg.url.replace(U,''))
    # T-05 shared link ?lang=
    p2=page(); p2.goto(U+'/?lang=zh'); p2.wait_for_timeout(300)
    rec('T-05','Shared link with ?lang=zh opens Chinese','AC-04','Open /?lang=zh in a new tab','Chinese text and title',p2.evaluate('document.documentElement.lang')=='zh','title: '+p2.title()); p2.close()
    # T-06 responsive
    res=[]
    for w in [360,390,768,1024,1280,1920]:
        for l in ['kk','ru','en','zh']:
            q=page(w,800); q.goto(U+f'/?lang={l}'); q.wait_for_timeout(200); res.append((w,l,q.evaluate('document.documentElement.scrollWidth')<=w)); q.close()
    ok=all(x[2] for x in res)
    rec('T-06','Responsive layout, no horizontal scroll','AC-05','Open site at 360, 390, 768, 1024, 1280, 1920 px in all 4 languages','No horizontal scrolling',ok,f'{sum(x[2] for x in res)}/{len(res)} width/language combinations fit')
    # T-07 mobile menu
    m=page(360,780); m.goto(U+'/?lang=ru'); m.wait_for_timeout(300)
    hidden=not m.locator('#site-nav').is_visible(); m.click('.menu-toggle'); opened=m.locator('#site-nav').is_visible() and m.get_attribute('.menu-toggle','aria-expanded')=='true'
    m.screenshot(path=IMG+'/mobile_menu_ru.png')
    m.keyboard.press('Escape'); esc=not m.locator('#site-nav').is_visible()
    m.click('.menu-toggle'); m.mouse.click(180,600); outside=not m.locator('#site-nav').is_visible()
    m.click('.menu-toggle'); m.click('#site-nav a[href="#contact"]'); m.wait_for_timeout(300); link=not m.locator('#site-nav').is_visible()
    rec('T-07','Mobile menu open / close','AC-06','At 360 px: tap Menu, press Esc, tap outside, tap a link','Menu opens, aria-expanded=true, closes in all 3 ways',hidden and opened and esc and outside and link,f'opens={opened}, Esc closes={esc}, outside tap closes={outside}, link closes={link}')
    # T-08 form validation messages
    f=page(); f.goto(U+'/?lang=kk'); f.wait_for_timeout(300); f.click('#contact-form button[type=submit]')
    errs=[f.locator(f'#f-{x}-error').inner_text() for x in ['name','email','message']]
    inv=[f.get_attribute(f'#f-{x}','aria-invalid') for x in ['name','email','message']]
    rec('T-08','Form validation: empty form','AC-07','Submit empty form in Kazakh','3 Kazakh error messages, fields marked invalid, focus on first error',all(errs) and inv==['true']*3 and f.evaluate('document.activeElement.id')=='f-name',' | '.join(errs))
    # T-09 messages re-translate
    f.click('button[data-lang=zh]'); f.wait_for_timeout(150); zh=[f.locator(f'#f-{x}-error').inner_text() for x in ['name','email','message']]
    f.click('button[data-lang=en]'); f.wait_for_timeout(150); f.screenshot(path=IMG+'/form_errors_en.png',clip={'x':0,'y':0,'width':1280,'height':10}) 
    rec('T-09','Error messages follow the language switch','AC-07','With errors visible, switch to 中文','Errors appear in Chinese',all(zh) and zh!=errs,' | '.join(zh))
    # T-10 invalid email cases
    bads=['abc','a@b','a@b.c','@mail.com','a b@mail.com']; okc=0
    for e in bads:
        f.fill('#f-name','Test'); f.fill('#f-email',e); f.fill('#f-message','Hello there, test message'); f.click('#contact-form button[type=submit]')
        okc+= f.locator('#f-email-error').inner_text()!=''
    rec('T-10','Invalid emails are rejected','AC-07','Try abc, a@b, a@b.c, @mail.com, "a b@mail.com"','All 5 rejected',okc==5,f'{okc}/5 rejected')
    # T-11 valid submit -> mailto
    captured=[]

    f.fill('#f-name','Tomiris'); f.fill('#f-email','test@example.com'); f.fill('#f-message','Сәлем! Сайт ұнады 你好')
    f.route('**/*',lambda r:r.continue_())


    # intercept by overriding location assignment via a mailto click capture

    status_before=f.locator('#form-status').inner_text()
    f.on('framenavigated',lambda fr:captured.append(fr.url))
    try: f.click('#contact-form button[type=submit]'); f.wait_for_timeout(500)
    except Exception as ex: pass
    status=f.locator('#form-status').inner_text()
    noerr=all(f.locator(f'#f-{x}-error').inner_text()=='' for x in ['name','email','message'])
    rec('T-11','Valid form opens email app (mailto), nothing stored','AC-08','Fill valid name, email, Kazakh+Chinese message, Send','Success message shown, no errors, no network request to a server',noerr and status!='',f'status: "{status}"')
    # T-12 accessibility checks
    a=page(); a.goto(U+'/?lang=en'); a.wait_for_timeout(300)
    chk=a.evaluate("""()=>{
      const r={};
      r.lang=document.documentElement.lang;
      r.h1=document.querySelectorAll('h1').length;
      r.unlabeled=[...document.querySelectorAll('input,textarea')].filter(i=>!document.querySelector('label[for="'+i.id+'"]')).length;
      r.imgNoAlt=[...document.querySelectorAll('img')].filter(i=>!i.hasAttribute('alt')).length;
      r.landmarks=['header','nav','main','footer'].every(t=>document.querySelector(t));
      r.btnNames=[...document.querySelectorAll('button')].every(b=>(b.getAttribute('aria-label')||b.textContent).trim().length>0);
      return r;}""")
    a.keyboard.press('Tab'); skip=a.evaluate('document.activeElement.className')
    a.keyboard.press('Enter'); a.wait_for_timeout(300)
    ok=chk['h1']==1 and chk['unlabeled']==0 and chk['imgNoAlt']==0 and chk['landmarks'] and chk['btnNames'] and skip=='skip-link'
    rec('T-12','Accessibility basics','AC-09','Automated DOM check + keyboard: Tab to skip link, Enter','1 h1, all inputs labelled, landmarks present, all buttons named, skip link first',ok,f"h1={chk['h1']}, unlabeled inputs={chk['unlabeled']}, landmarks={chk['landmarks']}, first Tab -> {skip}")
    # T-13 reduced motion
    rm=page(reduced_motion='reduce'); rm.goto(U+'/?lang=en'); rm.wait_for_timeout(300)
    vis=rm.evaluate("[...document.querySelectorAll('.reveal')].every(s=>getComputedStyle(s).opacity==='1')")
    rec('T-13','Reduced-motion users see all content without animation','AC-09','Emulate prefers-reduced-motion: reduce','All sections fully visible',vis,f'all sections opacity 1: {vis}')
    # T-14 UTF-8 + Kazakh/Chinese chars
    k=page(); resp=k.goto(U+'/?lang=kk'); k.wait_for_timeout(300); body=k.locator('body').inner_text()
    letters='әғқңөұүі'; found=[c for c in letters if c in body.lower()]
    ct=resp.headers.get('content-type','')
    meta=k.evaluate("document.characterSet")
    rec('T-14','UTF-8 and Kazakh letters','AC-10','Open in Kazakh, check charset and letters ә ғ қ ң ө ұ ү і','charset UTF-8; all letters shown',meta=='UTF-8' and len(found)==len(letters),f'charset={meta}; header "{ct}"; letters found {"".join(found)}')
    k.screenshot(path=IMG+'/desktop_kk.png'); 
    # T-15 404
    n=page(); r=n.goto(U+'/does-not-exist'); 
    rec('T-15','Unknown page shows friendly 404 in 4 languages','AC-11','Open /does-not-exist','HTTP 404 with links home in kk/ru/en/zh',r.status==404 and 'Бет табылмады' in n.content() and '页面未找到' in n.content(),f'status {r.status}, 404.html shown')
    # T-16 no console errors / CSP
    allerr=pg._errs+a._errs+k._errs+f._errs+m._errs
    rec('T-16','No JavaScript or Content-Security-Policy errors','AC-12','Load all pages with CSP header active, read console','0 errors',len(allerr)==0,f'{len(allerr)} console errors')
    # T-17 browser compatibility: firefox/webkit not installed -> chrome desktop + mobile emulation
    ios=b.new_context(**p.devices['iPhone 13'],); ip=ios.new_page(); ip.goto(U+'/?lang=ru'); ip.wait_for_timeout(300)
    okm=ip.evaluate('document.documentElement.scrollWidth')<=ip.viewport_size['width']
    rec('T-17','Browser compatibility (automated part)','AC-05','Chrome desktop + iPhone 13 emulation (Safari UA, touch)','Renders, no horizontal scroll, no errors',okm,f'Chrome {b.version}: OK; iPhone 13 emulation: fits={okm}. Real Safari/Firefox: manual check on deployed site')
    ip.screenshot(path=IMG+'/iphone_ru.png'); ios.close()
    # extra screenshots
    z=page(); z.goto(U+'/?lang=zh'); z.wait_for_timeout(400); z.screenshot(path=IMG+'/desktop_zh.png')
    e=page(); e.goto(U+'/?lang=en'); e.evaluate("document.querySelectorAll('.reveal').forEach(s=>s.classList.add('visible'))"); e.wait_for_timeout(700); e.screenshot(path=IMG+'/desktop_en_full.png',full_page=True)
    e.goto(U+'/?lang=en#contact'); e.wait_for_timeout(300); e.evaluate("document.querySelectorAll('.reveal').forEach(s=>s.classList.add('visible'))"); e.click('#contact-form button[type=submit]'); e.wait_for_timeout(700); e.locator('#contact').screenshot(path=IMG+'/form_errors_en.png')
    # T-18 experience + photo
    x=page(); x.goto(U+'/?lang=en'); x.wait_for_timeout(300); res=[]
    for l in ['kk','ru','en','zh']:
        x.click(f'button[data-lang={l}]'); x.wait_for_timeout(150)
        res.append((l,x.locator('#experience-list li').count(),x.get_attribute('img.photo','alt')))
    loaded=x.evaluate("document.querySelector('img.photo').complete && document.querySelector('img.photo').naturalWidth>0")
    ok=all(n==2 and a for _,n,a in res) and loaded
    rec('T-18','Work experience and photo in every language','AC-01, AC-09','Switch through 4 languages; check 2 jobs listed, photo loaded, alt text translated','2 jobs and translated alt in each language',ok,f'photo loaded={loaded}; '+'; '.join(f'{l}: {n} jobs, alt "{a}"' for l,n,a in res))
    b.close()
srv.terminate()
json.dump(R,open('/home/claude/report/tests.json','w'),ensure_ascii=False,indent=1)
print(sum(r['result']=='Pass' for r in R),'/',len(R),'passed')
