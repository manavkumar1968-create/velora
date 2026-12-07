# VELORA website

## Run locally
1. Install Node.js.
2. Open this folder in a terminal.
3. Run `npm install`
4. Run `npm start`
5. Open `http://localhost:3000`

## WhatsApp notifications
The website itself works without WhatsApp setup. Automatic owner notifications require:
- A Meta WhatsApp Business Cloud API setup
- A WhatsApp Cloud API access token
- A Phone Number ID
- The owner's WhatsApp number in international format

Set these as server environment variables:
- `WA_TOKEN`
- `WA_PHONE_NUMBER_ID`
- `OWNER_WHATSAPP`

Deploy the Node app to a public HTTPS host. Do not put API tokens in `index.html`.
WhatsApp platform policies, recipient eligibility, and messaging rules apply.
