<!--
  Contact form, handled by Netlify Forms (replaces Contact Form 7 + Really Simple CAPTCHA).
  Netlify finds this form when it builds the site (data-netlify="true") and emails each
  message to the address set in the Netlify dashboard (Forms → Form notifications).
  Spam protection: a hidden "honeypot" field that people never see but bots fill in, plus
  Netlify's built-in spam filter. No picture-puzzle CAPTCHA to type.
-->
<form
	name="contact"
	method="POST"
	action="/thank-you"
	data-netlify="true"
	netlify-honeypot="company-website"
	class="contact-form"
>
	<input type="hidden" name="form-name" value="contact" />
	<p class="honeypot" aria-hidden="true">
		<label>
			Leave this empty: <input name="company-website" tabindex="-1" autocomplete="off" />
		</label>
	</p>

	<p class="required-note">Fields marked <span aria-hidden="true">*</span> are required.</p>

	<div class="field">
		<label for="first-name">First name<span class="req" aria-hidden="true">*</span></label>
		<input id="first-name" name="first-name" type="text" autocomplete="given-name" required />
	</div>

	<div class="field">
		<label for="last-name">Last name<span class="req" aria-hidden="true">*</span></label>
		<input id="last-name" name="last-name" type="text" autocomplete="family-name" required />
	</div>

	<div class="field">
		<label for="email">Your email<span class="req" aria-hidden="true">*</span></label>
		<input id="email" name="email" type="email" autocomplete="email" required />
	</div>

	<div class="field">
		<label for="phone">Telephone</label>
		<input id="phone" name="phone" type="tel" autocomplete="tel" />
	</div>

	<div class="field">
		<label for="where-live">
			Where do you currently live?<span class="req" aria-hidden="true">*</span>
		</label>
		<input id="where-live" name="where-live" type="text" autocomplete="address-level2" required />
	</div>

	<div class="field">
		<label for="how-heard">
			How did you hear about us?<span class="req" aria-hidden="true">*</span>
		</label>
		<input id="how-heard" name="how-heard" type="text" required />
	</div>

	<div class="field checkbox">
		<input id="mailing-list" name="mailing-list" type="checkbox" value="yes" />
		<label for="mailing-list">Add me to your mailing list</label>
	</div>

	<div class="field">
		<label for="message">Message</label>
		<textarea id="message" name="message" rows="10" maxlength="2000"></textarea>
	</div>

	<button type="submit" class="button">Submit</button>
</form>

<style>
	/* Field sizes measured from the current Contact Form 7 form */
	.honeypot {
		position: absolute;
		left: -9999px;
	}

	.required-note {
		margin: 0 0 20px;
		font-size: 16px;
		color: var(--c-text-muted);
	}

	.field {
		margin-bottom: 27.6px;
	}

	label {
		display: block;
		font-size: var(--text-size);
		line-height: 1.6;
	}

	input:not([type='checkbox']),
	textarea {
		display: block;
		width: 100%;
		padding: 17.25px;
		border: 1px solid var(--c-border);
		border-radius: 2px;
		background: var(--c-field-bg);
		font: inherit;
		font-size: var(--text-size);
		line-height: 1.6;
		color: #666666;
	}

	input:focus,
	textarea:focus {
		border-color: var(--c-link);
		background: #fff;
		color: var(--c-text);
	}

	/* Show problems only after the visitor has interacted with a field */
	input:user-invalid,
	textarea:user-invalid {
		border-color: var(--c-error);
		box-shadow: 0 0 0 1px var(--c-error);
	}

	.checkbox {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		padding-left: 23px;
	}

	.checkbox input {
		width: 1.1em;
		height: 1.1em;
		margin: 0;
		accent-color: var(--c-button);
	}

	.checkbox label {
		margin: 0;
	}
</style>
