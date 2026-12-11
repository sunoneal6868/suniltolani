import { html, type Raw } from '../html'
import type { Form, SiteContent } from '../types'

/** What the script reads: the dialog's title and the first lines of the WhatsApp message. */
const words = (form: Form) =>
  html`data-title="${form.dialogTitle}" data-subtitle="${form.dialogSubtitle}" data-header="${form.header}" data-opening="${form.opening}"`

/** Field labels stay in code: they are also the labels inside the WhatsApp message. */
export const engageDialog = ({ engage }: SiteContent): Raw => html`<dialog class="engage" id="engage" aria-labelledby="engage-title">
    <div class="engage-top">
      <div class="tabs" role="tablist" aria-label="How would you like to work together?">
        <button type="button" role="tab" id="tab-consult" aria-controls="form-consult" data-tab="consult">Consult</button>
        <button type="button" role="tab" id="tab-speak" aria-controls="form-speak" data-tab="speak">Speaking</button>
        <button type="button" role="tab" id="tab-collaborate" aria-controls="form-collaborate" data-tab="collaborate">Collaborate</button>
      </div>
      <button type="button" class="close" id="closeEngage">Close</button>
    </div>
    <h2 id="engage-title">${engage.consult.dialogTitle}</h2>
    <p class="engage-sub" id="engage-sub"></p>

    <form id="form-consult" role="tabpanel" aria-labelledby="tab-consult" ${words(engage.consult)}>
      <label class="full">What’s happening right now?<textarea name="Situation" rows="4" maxlength="900" required></textarea></label>
      <label>Your name<input name="Name" autocomplete="name" required /></label>
      <label>WhatsApp number<input name="WhatsApp" type="tel" autocomplete="tel" inputmode="tel" pattern="[0-9+ \\(\\)\\-]{8,20}" title="Enter a phone number, 8 to 20 digits, for example 0812 3456 7890" required /></label>
      <label>Email <small>optional</small><input name="Email" type="email" autocomplete="email" /></label>
      <label>Company and role <small>optional</small><input name="Company and role" autocomplete="organization" /></label>
      <label>I need help with<select name="Area" required><option value="">Choose one</option><option>Life coaching</option><option>Counseling</option><option>Hypnotherapy</option><option>Business coaching</option><option>Business consulting</option><option>Advisory (Fractional CEO)</option><option>Leadership &amp; mindset coaching</option><option>Executive consulting</option><option>Tech consulting &amp; AI enablement</option><option>Personal &amp; product branding</option><option>Not sure yet</option></select></label>
      <label>Preferred format<select name="Format"><option>Online</option><option>In person</option><option>Either</option></select></label>
      <button type="submit" class="btn btn-wine full">Continue to WhatsApp</button>
      <p class="engage-note full">This opens WhatsApp with your message as a draft. You can read and edit it there before you send it.</p>
    </form>

    <form id="form-speak" role="tabpanel" aria-labelledby="tab-speak" ${words(engage.speak)} hidden>
      <label>Your name<input name="Name" autocomplete="name" required /></label>
      <label>Organisation<input name="Organisation" autocomplete="organization" required /></label>
      <label>WhatsApp number<input name="WhatsApp" type="tel" autocomplete="tel" inputmode="tel" pattern="[0-9+ \\(\\)\\-]{8,20}" title="Enter a phone number, 8 to 20 digits, for example 0812 3456 7890" required /></label>
      <label>Email<input name="Email" type="email" autocomplete="email" required /></label>
      <label>Event name<input name="Event" required /></label>
      <label>Date <small>optional</small><input name="Date" type="date" /></label>
      <label>City or online<input name="Location" required /></label>
      <label>Audience size <small>optional</small><input name="Audience size" inputmode="numeric" /></label>
      <label class="full">Format<select name="Format" required><option value="">Choose one</option><option>Keynote</option><option>Workshop</option><option>Corporate training</option><option>Panel</option><option>Podcast or media</option></select></label>
      <label class="full">Topic and what the audience should leave with<textarea name="Brief" rows="4" maxlength="900" required></textarea></label>
      <button type="submit" class="btn btn-wine full">Continue to WhatsApp</button>
      <p class="engage-note full">This opens WhatsApp with your message as a draft. You can read and edit it there before you send it.</p>
    </form>

    <form id="form-collaborate" role="tabpanel" aria-labelledby="tab-collaborate" ${words(engage.collaborate)} hidden>
      <label>Your name<input name="Name" autocomplete="name" required /></label>
      <label>Brand or organisation <small>optional</small><input name="Organisation" autocomplete="organization" /></label>
      <label>WhatsApp number<input name="WhatsApp" type="tel" autocomplete="tel" inputmode="tel" pattern="[0-9+ \\(\\)\\-]{8,20}" title="Enter a phone number, 8 to 20 digits, for example 0812 3456 7890" required /></label>
      <label>Email<input name="Email" type="email" autocomplete="email" required /></label>
      <label>Type of collaboration<select name="Type" required><option value="">Choose one</option><option>BigThinkersID brand partnership</option><option>Content or media</option><option>Books or publishing</option><option>Business partnership</option><option>Something else</option></select></label>
      <label>Website or social link <small>optional</small><input name="Link" inputmode="url" /></label>
      <label class="full">Your idea<textarea name="Idea" rows="4" maxlength="900" required></textarea></label>
      <label class="full">Timeline or budget <small>optional</small><input name="Timeline or budget" /></label>
      <button type="submit" class="btn btn-wine full">Continue to WhatsApp</button>
      <p class="engage-note full">This opens WhatsApp with your message as a draft. You can read and edit it there before you send it.</p>
    </form>

    <div class="ready" id="ready" hidden tabindex="-1">
      <h3>One last step.</h3>
      <p>Your message is ready. It reaches Sunil only after you press <strong>send</strong> in WhatsApp.</p>
      <pre id="preview"></pre>
      <div class="ready-actions">
        <a class="btn btn-wine" id="waLink" target="_blank" rel="noopener">Open WhatsApp</a>
        <button type="button" class="btn btn-line" id="copyBtn">Copy message</button>
        <button type="button" class="btn btn-line" id="editBtn">Edit answers</button>
      </div>
    </div>
    <p class="privacy">This page does not store your answers.</p>
  </dialog>`
