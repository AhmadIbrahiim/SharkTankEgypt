// Optional Google sign-in for the Shark Challenge. Guests keep playing; signing in links this browser's
// key to an account, so the career, badges and rank follow the player to any device.
type Account = {name: string | null; email: string | null; slug?: string} | null;
type Request = (action: string, args: object) => Promise<any>;
type GoogleId = {
  initialize(options: object): void;
  renderButton(parent: HTMLElement, options: object): void;
  disableAutoSelect(): void;
};
declare global { interface Window { google?: {accounts: {id: GoogleId}} } }

export function accounts(clientId: string, request: Request, ar: boolean, changed: () => void, elsewhere?: () => void) {
  const mounts = new Map<HTMLElement, string>();
  let account: Account | undefined;
  let loading: Promise<Account> | undefined;
  // Bumped whenever this browser's identity changes, so older lookups can't restore it.
  let generation = 0;
  let library: Promise<GoogleId> | undefined;
  let status = '';

  const load = () => library ??= new Promise((ready, failed) => {
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.onload = () => {
      const id = window.google!.accounts.id;
      id.initialize({client_id: clientId, callback: signIn, auto_select: false, cancel_on_tap_outside: true});
      ready(id);
    };
    script.onerror = () => { library = undefined; failed(new Error('gsi')); };
    document.head.append(script);
  });

  async function current() {
    if (account !== undefined) return account;
    if (!loading) {
      const asked = generation;
      const pending: Promise<Account> = request('account', {}).then(body => {
        // A key change while this lookup ran makes its answer stale, so ask again.
        if (asked !== generation) return current();
        return account = body.account as Account;
      }).finally(() => { if (loading === pending) loading = undefined; });
      loading = pending;
    }
    return loading;
  }

  async function signIn({credential}: {credential: string}) {
    status = ar ? 'جارٍ تسجيل الدخول…' : 'Signing in…';
    render();
    try {
      account = (await request('signin', {credential})).account;
      generation++;
      loading = undefined;
      status = '';
      changed();
    } catch (error) {
      status = (error as Error).message === 'linked'
        ? (ar ? 'هذا المتصفح مرتبط بحساب آخر. سجّل الخروج أولًا.' : 'This browser is linked to another account. Sign out first.')
        : (ar ? 'تعذّر تسجيل الدخول. حاول من جديد.' : 'Couldn’t sign you in. Please try again.');
    }
    render();
  }

  async function signOut() {
    const key = localStorage.getItem('shark-key');
    try { await request('signout', {}); } catch { /* Still forget this browser's credentials offline. */ }
    if (localStorage.getItem('shark-key') !== key) return;
    localStorage.removeItem('shark-name');
    localStorage.removeItem('shark-sound');
    localStorage.removeItem('shark-key');
    window.google?.accounts.id.disableAutoSelect();
    location.reload();
  }

  function draw(box: HTMLElement, pitch: string) {
    box.replaceChildren();
    if (account) {
      const line = document.createElement('p');
      const who = document.createElement('bdi');
      who.textContent = account.name || account.email || '';
      line.append(ar ? 'مسجّل باسم ' : 'Signed in as ', who);
      const out = document.createElement('button');
      out.type = 'button';
      out.className = 'signout';
      out.textContent = ar ? 'تسجيل الخروج' : 'Sign out';
      out.onclick = signOut;
      box.append(line);
      // The player's public profile, where they also see who viewed it.
      if (account.slug) {
        const page = document.createElement('a');
        page.className = 'profileLink';
        page.href = `${ar ? '' : '/en'}/p/${encodeURIComponent(account.slug)}/`;
        page.textContent = ar ? 'بروفايلي' : 'My profile';
        box.append(page);
      }
      box.append(out);
      return;
    }
    const text = document.createElement('p');
    text.textContent = pitch;
    const button = document.createElement('div');
    button.className = 'gsi';
    box.append(text, button);
    if (status) {
      const note = document.createElement('small');
      note.setAttribute('role', 'status');
      note.textContent = status;
      box.append(note);
    }
    load().then(id => id.renderButton(button, {
      theme: 'outline', size: 'large', shape: 'pill', text: 'continue_with', locale: ar ? 'ar' : 'en',
    })).catch(() => { text.textContent = ar ? 'تسجيل الدخول غير متاح الآن.' : 'Sign-in is unavailable right now.'; });
  }

  // Another tab signing in or out changes this browser's key, so ask again who is signed in.
  window.addEventListener('storage', event => {
    if (event.key !== 'shark-key') return;
    if (event.oldValue && !event.newValue) return location.reload();
    generation++;
    account = undefined;
    loading = undefined;
    current().then(render, () => {});
    elsewhere?.();
  });

  function render() {
    document.documentElement.toggleAttribute('data-signed-in', !!account);
    for (const [box, pitch] of mounts) if (box.isConnected) draw(box, pitch);
  }

  return {
    enabled: !!clientId,
    // Shows the sign-in pitch, or who is signed in when `always` is set. Returns whether the box is visible.
    async show(box: HTMLElement, pitch: string, always = false) {
      box.hidden = true;
      if (!clientId) return false;
      let who: Account;
      try { who = await current(); } catch { return false; }
      document.documentElement.toggleAttribute('data-signed-in', !!who);
      if (who && !always) return false;
      mounts.set(box, pitch);
      draw(box, pitch);
      box.hidden = false;
      return true;
    },
  };
}
