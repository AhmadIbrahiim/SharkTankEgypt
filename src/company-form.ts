// The "Your company on the board" panel in My career: locked until sign-in and 1,000 XP, then a short form
// whose entry stays hidden from the board until it is reviewed.
type Request = (action: string, args: object) => Promise<any>;
type Company = {slug: string; name: string; site: string; pitch: string; status: string; note: string | null; role: string | null; version: number};
type Mine = {xp: number; unlock: number; company: Company | null; team?: string | null};

const el = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;

export function companyPanel(request: Request, ar: boolean, fmt: Intl.NumberFormat) {
  const form = el<HTMLFormElement>('companyForm');
  const fields = {
    name: el<HTMLInputElement>('companyNameInput'),
    role: el<HTMLInputElement>('companyRoleInput'),
    site: el<HTMLInputElement>('companySiteInput'),
    pitch: el<HTMLTextAreaElement>('companyPitchInput'),
  };
  let state: Mine | undefined;
  let busy = false;
  let loads = 0;

  const text = {
    guest: ar ? 'سجّل دخولك واجمع 1,000 نقطة خبرة لتضيف شركتك بجانب اسمك في الترتيب.'
      : 'Sign in and reach 1,000 XP to add your company next to your name on the leaderboard.',
    locked: (left: number) => ar ? `اجمع 1,000 نقطة خبرة لتضيف شركتك. باقي لك ${fmt.format(left)} نقطة.`
      : `Reach 1,000 XP to add your company. ${fmt.format(left)} XP to go.`,
    team: (name: string) => ar ? ` أنت الآن في فريق «${name}»، وإضافة شركتك تنقلك إلى فريقها.`
      : ` You play for ${name} now; adding your own company moves you to its team.`,
    open: ar ? 'أضف شركتك بجانب اسمك في الترتيب. من يضغط عليها يذهب إلى موقعك مباشرة.'
      : 'Put your company next to your name on the leaderboard. Anyone who taps it goes straight to your site.',
    owned: {
      live: ar ? 'تظهر شركتك بجانب اسمك كلما كنت ضمن أول 10.' : 'Your company shows next to your name whenever you make the top 10.',
      pending: ar ? 'سنراجعها قريبًا، ولن تظهر في الترتيب قبل ذلك.' : 'We’ll check it soon. It stays off the board until then.',
      refused: ar ? 'عدّلها وأرسلها من جديد للمراجعة.' : 'Edit it and send it for review again.',
    } as Record<string, string>,
    status: {
      pending: ar ? 'في انتظار المراجعة' : 'Waiting for review',
      live: ar ? 'ظاهرة في الترتيب' : 'Live on the board',
      refused: ar ? 'لم تُقبل' : 'Not approved',
    } as Record<string, string>,
    reason: ar ? 'السبب: ' : 'Reason: ',
    confirm: (name: string) => ar ? `إزالة «${name}» من الترتيب؟ يمكنك إضافتها لاحقًا، لكنها ستحتاج إلى مراجعة جديدة.`
      : `Remove ${name} from the leaderboard? You can add it again later, but it will need another review.`,
    remove: (name: string) => ar ? `إزالة ${name}` : `Remove ${name}`,
    errors: {
      'company-name': ar ? 'اكتب اسم شركة من 2 إلى 40 حرفًا.' : 'Enter a company name of 2 to 40 characters.',
      'company-site': ar ? 'اكتب عنوان موقعك، مثل example.com.' : 'Enter your website address, like example.com.',
      'company-pitch': ar ? 'اكتب سطرًا من 10 إلى 90 حرفًا.' : 'Write one line of 10 to 90 characters.',
      'company-role': ar ? 'اكتب دورك في 40 حرفًا أو أقل.' : 'Keep your role to 40 characters.',
      locked: ar ? 'تحتاج إلى 1,000 نقطة خبرة أولًا.' : 'You need 1,000 XP first.',
      signin: ar ? 'سجّل دخولك أولًا.' : 'Sign in first.',
      other: ar ? 'تعذّر الحفظ. حاول من جديد.' : 'Couldn’t save. Please try again.',
      stale: ar ? 'تغيّرت شركتك من مكان آخر، فعرضنا آخر نسخة منها.' : 'Your company changed somewhere else, so this shows the latest version.',
    } as Record<string, string>,
  };

  // Mirrors the Worker's checks so a mistake shows on blur, before anything is sent.
  const checks: Record<string, () => string> = {
    name: () => { const v = fields.name.value.trim(); return v.length >= 2 && v.length <= 40 ? '' : 'company-name'; },
    // Loose on purpose (Arabic domains, query strings); the Worker does the strict check.
    site: () => /^(https?:\/\/)?[^\s/?#.]+(\.[^\s/?#.]+)+([/?#]\S*)?$/iu.test(fields.site.value.trim()) ? '' : 'company-site',
    pitch: () => { const v = fields.pitch.value.trim(); return v.length >= 10 && v.length <= 90 ? '' : 'company-pitch'; },
  };
  const errorBox = (key: string) => el('company' + key[0].toUpperCase() + key.slice(1) + 'Error');
  function mark(key: string, code: string) {
    const field = fields[key as keyof typeof fields];
    field.setAttribute('aria-invalid', String(!!code));
    errorBox(key).textContent = code ? text.errors[code] : '';
  }
  for (const key of Object.keys(fields)) {
    const field = fields[key as keyof typeof fields];
    if (checks[key]) field.addEventListener('blur', () => { if (field.value.trim()) mark(key, checks[key]()); });
    field.addEventListener('input', () => { mark(key, ''); el('companyError').textContent = ''; });
  }
  const count = () => { el('companyPitchCount').textContent = `${fmt.format(fields.pitch.value.length)} / ${fmt.format(90)}`; };
  fields.pitch.addEventListener('input', count);

  function draw() {
    const box = el('company');
    box.hidden = false;
    form.hidden = true;
    el('confirmRemove').hidden = true;
    el('companyActions').hidden = false;
    el('companyCard').hidden = true;
    el('addCompany').hidden = true;
    el('companyMeter').hidden = true;
    if (!state) { el('companyIntro').textContent = text.guest; return; }
    const {xp, unlock, company} = state;
    if (company) {
      el('companyIntro').textContent = text.owned[company.status] || '';
      el('companyCard').hidden = false;
      el('companyName').textContent = company.name;
      const status = el('companyStatus');
      status.textContent = text.status[company.status] || '';
      status.className = 'status ' + company.status;
      el('companyPitch').textContent = company.pitch;
      el('companySite').textContent = company.site.replace(/^https?:\/\//, '').replace(/\/$/, '');
      el('companyNote').textContent = company.status === 'refused' && company.note ? text.reason + company.note : '';
      return;
    }
    if (xp < unlock) {
      el('companyIntro').textContent = text.locked(unlock - xp);
      el('companyMeter').hidden = false;
      el('companyMeter').querySelector('span')!.style.width = Math.min(100, xp / unlock * 100) + '%';
      return;
    }
    el('companyIntro').textContent = text.open + (state.team ? text.team(state.team) : '');
    el('addCompany').hidden = false;
  }

  function openForm() {
    const company = state?.company;
    fields.name.value = company?.name || '';
    fields.role.value = company?.role || '';
    fields.site.value = company?.site.replace(/^https:\/\//, '') || '';
    fields.pitch.value = company?.pitch || '';
    for (const key of Object.keys(fields)) mark(key, '');
    el('companyError').textContent = '';
    count();
    el('companyCard').hidden = el('addCompany').hidden = true;
    form.hidden = false;
    fields.name.focus();
  }

  el('addCompany').onclick = el('editCompany').onclick = openForm;
  el('cancelCompany').onclick = () => { draw(); (state?.company ? el('editCompany') : el('addCompany')).focus(); };
  el('removeCompany').onclick = () => {
    const name = state?.company?.name || '';
    el('confirmRemoveText').textContent = text.confirm(name);
    el('confirmRemoveYes').textContent = text.remove(name);
    el('companyActions').hidden = true;
    el('confirmRemove').hidden = false;
    el('cancelRemove').focus();
  };
  el('cancelRemove').onclick = () => { el('confirmRemove').hidden = true; el('companyActions').hidden = false; el('removeCompany').focus(); };
  el('confirmRemoveYes').onclick = async () => {
    if (busy) return;
    busy = true;
    // Only the newest panel load may draw: a sign-out while this runs must not bring the old company back.
    const gen = loads;
    try {
      const next = await request('removeCompany', {version: state?.company?.version});
      if (gen !== loads) return;
      state = next;
      draw();
      el('addCompany').focus();
    } catch (error) {
      if (gen !== loads) return;
      if ((error as Error).message === 'stale') return void reload();
      el('companyNote').textContent = text.errors.other;
    }
    finally { busy = false; }
  };

  form.onsubmit = async event => {
    event.preventDefault();
    if (busy) return;
    let first: HTMLElement | undefined;
    for (const key of Object.keys(checks)) {
      const code = checks[key]();
      mark(key, code);
      if (code && !first) first = fields[key as keyof typeof fields];
    }
    if (first) return first.focus();
    busy = true;
    const submit = form.querySelector<HTMLButtonElement>('[type=submit]')!;
    submit.setAttribute('aria-busy', 'true');
    const gen = loads;
    try {
      // `version` is what this form was opened on, so a stale form can't overwrite a newer save or a removal.
      const next = await request('saveCompany', {name: fields.name.value, role: fields.role.value, site: fields.site.value,
        pitch: fields.pitch.value, version: state?.company?.version ?? null});
      if (gen !== loads) return;
      state = next;
      draw();
      el('editCompany').focus();
    } catch (error) {
      if (gen !== loads) return;
      const code = (error as Error).message;
      if (code === 'stale') return void reload();
      const key = code.replace('company-', '');
      if (key in fields && code !== key) { mark(key, code); fields[key as keyof typeof fields].focus(); }
      else el('companyError').textContent = text.errors[code] || text.errors.other;
    } finally {
      busy = false;
      submit.removeAttribute('aria-busy');
    }
  };

  // The company changed somewhere else (another tab, or another account on this browser): show what is there now.
  async function reload() {
    await panel.load(document.documentElement.hasAttribute('data-signed-in'));
    (el('companyCard').hidden ? el('companyIntro') : el('companyNote')).textContent = text.errors.stale;
  }

  const panel = {
    // Signed-out players see what unlocks the panel; signed-in players get their own state from the Worker.
    async load(signedIn: boolean) {
      // A sign-in or sign-out while this runs starts a newer load; only the newest may draw.
      const gen = ++loads;
      let next: Mine | undefined;
      if (signedIn) {
        try { next = await request('company', {}); } catch { if (gen === loads) el('company').hidden = true; return; }
      }
      if (gen !== loads) return;
      state = next;
      draw();
    },
    open() {
      el('company').scrollIntoView({block: 'center'});
      const target = [el('addCompany'), el('editCompany')].find(button => button.offsetParent);
      target?.focus({preventScroll: true});
    },
  };
  return panel;
}
